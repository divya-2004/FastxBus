package com.hexaware.fastx.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name="Operator")
@Data
@NoArgsConstructor

public class BusOperator {
	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "operator_seq")
    @SequenceGenerator(name = "operator_seq", sequenceName = "operator_sequence", allocationSize = 1, initialValue = 201)
	private int operatorId;
	private String name;
	private String email;
	private String password;
	private String contactNumber;
	private String role = "Operator";

}
