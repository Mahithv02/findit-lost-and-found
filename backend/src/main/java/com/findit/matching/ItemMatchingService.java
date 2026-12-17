package com.findit.matching;

import com.findit.entity.Item;
import com.findit.entity.ItemType;
import com.findit.entity.ItemStatus;
import com.findit.repository.ItemRepository;
import org.springframework.stereotype.Service;
import com.findit.dto.ItemMatchResponse;
import java.util.Comparator;
import com.findit.exception.ResourceNotFoundException;
import org.springframework.security.core.Authentication;
import java.util.List;

@Service
public class ItemMatchingService {

    private final ItemRepository itemRepository;

    public ItemMatchingService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public ItemType getOppositeType(ItemType type) {

        if (type == ItemType.LOST) {
            return ItemType.FOUND;
        }

        return ItemType.LOST;
    }

    public List<Item> getMatchingCandidates(Item item) {

        ItemType oppositeType = getOppositeType(item.getType());

        return itemRepository.findByTypeAndStatus(
                oppositeType,
                ItemStatus.OPEN
        );
    }

        private int calculateCategoryScore(Item lostItem, Item foundItem) {

        if (lostItem.getCategory() == null ||
                foundItem.getCategory() == null) {
            return 0;
        }

        if (lostItem.getCategory().equalsIgnoreCase(
                foundItem.getCategory())) {
            return 25;
        }

        return 0;
    }

        private int calculateTitleScore(Item lostItem, Item foundItem) {

        if (lostItem.getTitle() == null ||
                foundItem.getTitle() == null) {
            return 0;
        }

        String lostTitle = lostItem.getTitle().toLowerCase();
        String foundTitle = foundItem.getTitle().toLowerCase();

        if (lostTitle.equals(foundTitle)) {
            return 30;
        }

        String[] lostWords = lostTitle.split("\\s+");

        int matchedWords = 0;

        for (String word : lostWords) {
            if (foundTitle.contains(word)) {
                matchedWords++;
            }
        }

        if (matchedWords > 0) {
            return (matchedWords * 30) / lostWords.length;
        }

        return 0;
    }

        private int calculateColorScore(Item lostItem, Item foundItem) {

        if (lostItem.getColor() == null ||
                foundItem.getColor() == null) {
            return 0;
        }

        if (lostItem.getColor().equalsIgnoreCase(
                foundItem.getColor())) {
            return 20;
        }

        return 0;
    }

        private int calculateLocationScore(Item lostItem, Item foundItem) {

        if (lostItem.getLocation() == null ||
                foundItem.getLocation() == null) {
            return 0;
        }

        if (lostItem.getLocation().equalsIgnoreCase(
                foundItem.getLocation())) {
            return 25;
        }

        return 0;
    }

        private int calculateMatchingScore(Item lostItem, Item foundItem) {

        int categoryScore = calculateCategoryScore(lostItem, foundItem);

        int titleScore = calculateTitleScore(lostItem, foundItem);

        int colorScore = calculateColorScore(lostItem, foundItem);

        int locationScore = calculateLocationScore(lostItem, foundItem);

        return categoryScore + titleScore + colorScore + locationScore;
    }

    public List<ItemMatchResponse> findMatches(Item item) {

    List<Item> candidates = getMatchingCandidates(item);

    return candidates.stream()
            .map(candidate -> {

                int score;

                if (item.getType() == ItemType.LOST) {
                    score = calculateMatchingScore(item, candidate);
                } else {
                    score = calculateMatchingScore(candidate, item);
                }

                return new ItemMatchResponse(
                        candidate.getId(),
                        candidate.getTitle(),
                        candidate.getCategory(),
                        candidate.getLocation(),
                        candidate.getColor(),
                        score
                );
            })
            .filter(match -> match.getMatchingScore() >= 40)
            .sorted(Comparator.comparingInt(
                    ItemMatchResponse::getMatchingScore
            ).reversed())
            .toList();
    }

     public List<ItemMatchResponse> findMatchesForCurrentUser(
            Long itemId,
            String email) {

        Item item = itemRepository.findByIdAndUser_Email(itemId, email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Item not found"));

        return findMatches(item);
    }
}