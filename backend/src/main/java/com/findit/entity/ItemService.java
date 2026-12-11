
// package com.findit.service;

// import com.findit.dto.CreateItemRequest;
// import com.findit.dto.ItemResponse;
// import com.findit.entity.Item;
// import com.findit.entity.ItemStatus;
// import com.findit.entity.User;
// import com.findit.repository.ItemRepository;
// import com.findit.repository.UserRepository;

// import org.springframework.stereotype.Service;

// @Service
// public class ItemService {

//     private final ItemRepository itemRepository;
//     private final UserRepository userRepository;

//     public ItemService(
//             ItemRepository itemRepository,
//             UserRepository userRepository) {

//         this.itemRepository = itemRepository;
//         this.userRepository = userRepository;
//     }

//     public ItemResponse createItem(
//             CreateItemRequest request,
//             String email) {

//         // Find the logged-in user
//         User user = userRepository.findByEmail(email)
//                 .orElseThrow(() ->
//                         new IllegalArgumentException("User not found"));

//         // Create a new item
//         Item item = new Item();

//         item.setTitle(request.getTitle());
//         item.setDescription(request.getDescription());
//         item.setCategory(request.getCategory());
//         item.setType(request.getType());
//         item.setStatus(ItemStatus.OPEN);
//         item.setLocation(request.getLocation());
//         item.setEventDate(request.getEventDate());
//         item.setColor(request.getColor());

//         // Connect item with its owner
//         item.setUser(user);

//         // Save item in database
//         Item savedItem = itemRepository.save(item);

//         // Return response DTO
//         return mapToResponse(savedItem);
//     }

//     private ItemResponse mapToResponse(Item item) {

//         return new ItemResponse(
//                 item.getId(),
//                 item.getTitle(),
//                 item.getDescription(),
//                 item.getCategory(),
//                 item.getType(),
//                 item.getStatus(),
//                 item.getLocation(),
//                 item.getEventDate(),
//                 item.getColor(),
//                 item.getUser().getId(),
//                 item.getCreatedAt()
//         );
//     }
// }
