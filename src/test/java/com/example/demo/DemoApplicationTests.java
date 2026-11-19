package com.example.demo;

import com.example.demo.character.CharacterRecord;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class DemoApplicationTests {

    @Test
    void characterRecordKeepsItsValues() {
        CharacterRecord character = new CharacterRecord(
                1L, "Test Character", "A test entry.", 100, 12, 8, null
        );

        assertEquals("Test Character", character.name());
        assertEquals(100, character.health());
        assertEquals(12, character.attack());
        assertEquals(8, character.defense());
    }
}
