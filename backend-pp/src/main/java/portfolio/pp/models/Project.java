package portfolio.pp.models;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;
import java.util.ArrayList;

@Entity
@Data
@Table(name = "Projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "project_name", length = 100, nullable = false)
    private String projectName;

    @Column(unique = true, length = 200, nullable = false)
    private String slug;

    @Column(name = "internal_endpoint", nullable = false)
    private String internalEndpoint;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "repository_url", columnDefinition="TEXT")
    private String repositoryUrl;

    @Column(columnDefinition="TEXT")
    private String description;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProjectScreenShot> screenshots = new ArrayList<>();
    
    // 1. For AccessLogs (Assuming Project has many logs)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AccessLog> accessLogs = new ArrayList<>();

    // 2. For ProjectSkills (The Joiner Table)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL)
    private List<ProjectSkill> projectSkills = new ArrayList<>();

    // 3. For ProjectTech (The Joiner Table)
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL)
    private List<ProjectTech> projectTechs = new ArrayList<>();
}
