package portfolio.pp.models;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Data;

@Entity
@Data
@Table(
    name = "experience_highlights",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_experience_highlight_order",
        columnNames = {"experience_id", "display_order"}
    )
)
public class ExperienceHighlight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "experience_id", nullable = false)
    @JsonIgnore
    private Experience experience;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String narrative;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;
}
