package com.example.demo.character;

/** A single character entry returned by the encyclopedia API. */
public record CharacterRecord(
        Long id,
        String name,
        String description,
        Integer health,
        Integer attack,
        Integer defense,
        String imageUrl
) {
}
