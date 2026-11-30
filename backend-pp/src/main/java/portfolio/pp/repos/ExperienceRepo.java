package portfolio.pp.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import portfolio.pp.models.Experience;

@Repository
public interface ExperienceRepo extends JpaRepository<Experience, Integer> {
    List<Experience> findAllByOrderByDisplayOrderAsc();
}
