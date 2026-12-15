
package com.findit.service;

import com.findit.dto.CreateItemRequest;
import com.findit.dto.ItemResponse;
import com.findit.dto.UpdateItemRequest;
import com.findit.entity.Item;
import com.findit.entity.ItemStatus;
import com.findit.entity.ItemType;
import com.findit.entity.User;
import com.findit.exception.ResourceNotFoundException;
import com.findit.repository.ItemRepository;
import com.findit.repository.UserRepository;
import com.findit.specification.ItemSpecification;

import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final UserRepository userRepository;

    public ItemService(
            ItemRepository itemRepository,
            UserRepository userRepository) {

        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
    }

    // Create a lost or found item
    public ItemResponse createItem(
            CreateItemRequest request,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        Item item = new Item();

        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setType(request.getType());
        item.setStatus(ItemStatus.OPEN);
        item.setLocation(request.getLocation());
        item.setEventDate(request.getEventDate());
        item.setColor(request.getColor());
        item.setUser(user);

        Item savedItem = itemRepository.save(item);

        return mapToResponse(savedItem);
    }

    // Get all items
    public List<ItemResponse> getAllItems() {

        return itemRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get item by ID
    public ItemResponse getItemById(Long id) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Item not found"));

        return mapToResponse(item);
    }

    // Get items belonging to the logged-in user
    public List<ItemResponse> getMyItems(String email) {

        return itemRepository.findByUser_Email(email)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Convert Item entity into ItemResponse DTO
    private ItemResponse mapToResponse(Item item) {

        return new ItemResponse(
                item.getId(),
                item.getTitle(),
                item.getDescription(),
                item.getCategory(),
                item.getType(),
                item.getStatus(),
                item.getLocation(),
                item.getEventDate(),
                item.getColor(),
                item.getUser().getId(),
                item.getCreatedAt()
        );
    }

    // Update an item owned by the logged-in user
    public ItemResponse updateItem(
            Long id,
            UpdateItemRequest request,
            String email) {

        Item item = itemRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Item not found"));

        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setEventDate(request.getEventDate());
        item.setColor(request.getColor());

        Item updatedItem = itemRepository.save(item);

        return mapToResponse(updatedItem);
    }

    // Delete an item owned by the logged-in user
    public void deleteItem(Long id, String email) {

        Item item = itemRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Item not found"));

        itemRepository.delete(item);
    }

    // Combined search with optional filters
    public List<ItemResponse> searchItems(
            String keyword,
            ItemType type,
            String category,
            String location) {

        Specification<Item> specification = Specification
                .where(ItemSpecification.hasKeyword(keyword))
                .and(ItemSpecification.hasType(type))
                .and(ItemSpecification.hasCategory(category))
                .and(ItemSpecification.hasLocation(location));

        return itemRepository.findAll(specification)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }
}
