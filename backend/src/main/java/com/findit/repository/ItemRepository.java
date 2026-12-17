
package com.findit.repository;

import com.findit.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import com.findit.entity.ItemType;
import com.findit.entity.ItemStatus;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long>,
        JpaSpecificationExecutor<Item> {
    List<Item> findByUser_Email(String email);

    Optional<Item> findByIdAndUser_Email(Long id, String email);

    List<Item> findByTypeAndStatus(
        ItemType type,
        ItemStatus status
);

}
