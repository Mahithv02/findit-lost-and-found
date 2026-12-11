
package com.findit.controller;

import com.findit.dto.CreateItemRequest;
import com.findit.dto.ItemResponse;
import com.findit.service.ItemService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping
    public ResponseEntity<ItemResponse> createItem(
            @Valid @RequestBody CreateItemRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        ItemResponse response =
                itemService.createItem(request, email);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
    @GetMapping
    public ResponseEntity<List<ItemResponse>> getAllItems() {

        List<ItemResponse> items = itemService.getAllItems();

        return ResponseEntity.ok(items);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ItemResponse> getItemById(
            @PathVariable Long id) {

        ItemResponse item = itemService.getItemById(id);

        return ResponseEntity.ok(item);
    }

    @GetMapping("/my-items")
    public ResponseEntity<List<ItemResponse>> getMyItems(
            Authentication authentication) {

        String email = authentication.getName();

        List<ItemResponse> items =
                itemService.getMyItems(email);

        return ResponseEntity.ok(items);
    }
}
