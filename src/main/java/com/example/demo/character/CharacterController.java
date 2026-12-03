package com.example.demo.character;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Placeholder endpoint for the future Characters database feature.
 * Add SQL query after creating the characters table.
 */
@RestController
@RequestMapping("/api/Characters")
public class CharacterController {

    @GetMapping
    public List<CharacterRecord> getCharacters() {
        // Intentionally empty until the database table and query are added.
        return List.of();
    }
}
