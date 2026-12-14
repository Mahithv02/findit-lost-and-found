
package com.findit.service;

import com.findit.dto.CreateItemRequest;
import com.findit.dto.ItemResponse;
import com.findit.entity.Item;
import com.findit.entity.ItemStatus;
import com.findit.entity.User;
import com.findit.repository.ItemRepository;
import com.findit.repository.UserRepository;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import java.util.List;
import com.findit.dto.UpdateItemRequest;
import com.findit.exception.ResourceNotFoundException;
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

   
    public List<ItemResponse> getAllItems() {

        List<Item> items = itemRepository.findAll();

        return items.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ItemResponse getItemById(Long id) {

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item not found"));

        return mapToResponse(item);
    }

    public List<ItemResponse> getMyItems(String email) {

    List<Item> items =
            itemRepository.findByUser_Email(email);

    return items.stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
}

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


    public ItemResponse updateItem(Long id, UpdateItemRequest request, String email) {

        Item item = itemRepository.findByIdAndUser_Email(id, email)
               .orElseThrow(() -> new ResourceNotFoundException("Item not found"));
        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setEventDate(request.getEventDate());
        item.setColor(request.getColor());

        Item updatedItem = itemRepository.save(item);

        return mapToResponse(updatedItem);
    }


    public void deleteItem(Long id, String email) {

        Item item = itemRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Item not found"));

        itemRepository.delete(item);
    }

    
}
