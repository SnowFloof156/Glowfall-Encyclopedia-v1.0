package com.example.demo.encyclopedia;

import java.util.List;
import java.util.Map;

import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.jdbc.core.JdbcTemplate;

/** Reads the four public encyclopedia tables without requiring fixed column names. */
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

    @GetMapping("/{section}")
    public List<Map<String, Object>> getRecords(@PathVariable String section) {
        String table = TABLES.get(section.toLowerCase());
        if (table == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown encyclopedia section.");
        }

        try {
            // The table name comes only from the whitelist above, never from raw user input.
            return jdbcTemplate.queryForList("SELECT * FROM `" + table + "` ORDER BY `id`");
        } catch (DataAccessException exception) {
            // Provide a clear API error if the table has not been created or MySQL is unavailable.
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Could not read the " + table + " table. Check that MySQL is running and the table exists.",
                    exception
            );
        }
    }
}
