package com.example.demo.encyclopedia;

import java.util.List;
import java.util.Map;

import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Reads the four encyclopedia tables from MySQL. */
@RestController
@RequestMapping("/api")
public class EncyclopediaController {
    private static final Map<String, String> TABLES = Map.of(
            "characters", "Characters",
            "weapons", "Weapons",
            "items", "Items",
            "armors", "Armors"
    );

    private final JdbcTemplate jdbcTemplate;

    public EncyclopediaController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /** Reports which database this application actually reached, without exposing credentials. */
    @GetMapping("/diagnostics/database")
    public Map<String, Object> databaseDiagnostics() {
        String database = jdbcTemplate.queryForObject("SELECT DATABASE()", String.class);
        String host = jdbcTemplate.queryForObject("SELECT @@hostname", String.class);
        Integer port = jdbcTemplate.queryForObject("SELECT @@port", Integer.class);
        List<String> tables = jdbcTemplate.queryForList("SHOW TABLES", String.class);
        return Map.of(
                "database", database == null ? "" : database,
                "mysqlHost", host == null ? "" : host,
                "mysqlPort", port == null ? 0 : port,
                "tables", tables
        );
    }

    @GetMapping("/{section}")
    public List<Map<String, Object>> getRecords(@PathVariable String section) {
        String requestedTable = TABLES.get(section.toLowerCase());
        if (requestedTable == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown encyclopedia section: " + section);
        }

        try {
            // MySQL on Linux can treat table-name capitalization as significant.
            // Find the real table name first, comparing names without regard to case.
            List<String> existingTables = jdbcTemplate.queryForList("SHOW TABLES", String.class);
            String actualTable = existingTables.stream()
                    .filter(name -> name.equalsIgnoreCase(requestedTable))
                    .findFirst()
                    .orElse(null);

            if (actualTable == null) {
                throw new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "The MySQL table '" + requestedTable + "' was not found in the connected database. " +
                                "Tables found: " + String.join(", ", existingTables)
                );
            }

            return jdbcTemplate.queryForList("SELECT * FROM `" + actualTable.replace("`", "``") + "`");
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (DataAccessException exception) {
            String detail = exception.getMostSpecificCause() == null
                    ? exception.getMessage()
                    : exception.getMostSpecificCause().getMessage();
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Could not read the " + requestedTable + " table: " + detail,
                    exception
            );
        }
    }
}
