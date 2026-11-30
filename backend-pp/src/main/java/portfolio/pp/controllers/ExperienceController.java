package portfolio.pp.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import portfolio.pp.models.Experience;
import portfolio.pp.repos.ExperienceRepo;

@RestController
@RequestMapping("/api/experiences")
public class ExperienceController {

    private final ExperienceRepo experienceRepo;

    public ExperienceController(ExperienceRepo experienceRepo) {
        this.experienceRepo = experienceRepo;
    }

    @GetMapping
    public List<Experience> getAllExperiences() {
        return experienceRepo.findAllByOrderByDisplayOrderAsc();
    }
}
