
package com.findit.controller;

import com.findit.dto.CreateItemRequest;
import com.findit.dto.ItemResponse;
import com.findit.service.ItemService;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.findit.dto.UpdateItemRequest;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestParam;
import com.findit.entity.ItemType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import com.findit.dto.ItemMatchResponse;
import com.findit.matching.ItemMatchingService;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService itemService;

    private final ItemMatchingService itemMatchingService;

    public ItemController(
        ItemService itemService,
        ItemMatchingService itemMatchingService) {

        this.itemService = itemService;
        this.itemMatchingService = itemMatchingService;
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
    public Page<ItemResponse> getAllItems(
            @PageableDefault(
                    page = 0,
                    size = 5,
                    sort = "createdAt",
                    direction = Sort.Direction.DESC
            ) Pageable pageable) {

        return itemService.getAllItems(pageable);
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


    @PutMapping("/{id}")
    public ResponseEntity<ItemResponse> updateItem(
            @PathVariable Long id,
            @Valid @RequestBody UpdateItemRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        ItemResponse updatedItem =
                itemService.updateItem(id, request, email);

        return ResponseEntity.ok(updatedItem);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        itemService.deleteItem(id, email);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public Page<ItemResponse> searchItems(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) ItemType type,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String location,
            @PageableDefault(
                    page = 0,
                    size = 5,
                    sort = "createdAt",
                    direction = Sort.Direction.DESC
            ) Pageable pageable) {

        return itemService.searchItems(
                keyword, type, category, location, pageable);
    }

    @GetMapping("/{id}/matches")
    public List<ItemMatchResponse> getItemMatches(
            @PathVariable Long id,
            Authentication authentication) {

        return itemMatchingService.findMatchesForCurrentUser(
                id,
                authentication.getName()
        );
    }

}
