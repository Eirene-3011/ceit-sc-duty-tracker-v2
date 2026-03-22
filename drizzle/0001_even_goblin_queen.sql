CREATE TABLE `duty_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`student_number` varchar(20) NOT NULL,
	`full_name` varchar(255) NOT NULL,
	`committee` varchar(100) NOT NULL,
	`position` varchar(100) NOT NULL,
	`duty_date` date NOT NULL,
	`time_in` time NOT NULL,
	`time_out` time,
	`total_hours` decimal(5,2) DEFAULT '0.00',
	`status` enum('Ongoing','Completed') NOT NULL DEFAULT 'Ongoing',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `duty_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `officers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`student_number` varchar(20) NOT NULL,
	`full_name` varchar(255) NOT NULL,
	`committee` varchar(100) NOT NULL,
	`position` varchar(100) NOT NULL,
	`course_year_section` varchar(100) NOT NULL,
	`age` int NOT NULL,
	`contact_number` varchar(20),
	`address` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `officers_id` PRIMARY KEY(`id`),
	CONSTRAINT `officers_student_number_unique` UNIQUE(`student_number`)
);
