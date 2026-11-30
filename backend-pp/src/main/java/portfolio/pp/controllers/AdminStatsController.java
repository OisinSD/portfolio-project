package portfolio.pp.controllers;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import portfolio.pp.models.Project;
import portfolio.pp.repos.ProjectRepo;

@RestController
@RequestMapping("/api/admin")
public class AdminStatsController {

    private final ProjectRepo projectRepo;
    private final String adminApiKey;

    public AdminStatsController(ProjectRepo projectRepo,
                                @Value("${ADMIN_STATS_API_KEY:}") String adminApiKey) {
        this.projectRepo = projectRepo;
        this.adminApiKey = adminApiKey;
    }

    @GetMapping("/stats")
    public List<Map<String, Object>> getStats(
            @RequestHeader(value = "X-Admin-Key", required = false) String suppliedKey) {
        if (adminApiKey.isBlank()) {
            throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Admin API key is not configured");
        }
        if (!adminApiKey.equals(suppliedKey)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Unauthorized");
        }
        return projectRepo.findProjectsByViewCount().stream()
            .map(result -> {
                Project project = result.getProject();
                return Map.<String, Object>of(
                    "projectId", project.getId(),
                    "projectName", project.getProjectName(),
                    "slug", project.getSlug(),
                    "viewCount", result.getViewCount()
                );
            })
            .collect(Collectors.toList());
    }
}
