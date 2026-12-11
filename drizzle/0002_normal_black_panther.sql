ALTER TABLE `user` RENAME COLUMN "name" TO "display_name";--> statement-breakpoint
ALTER TABLE `user` ADD `first_name` text;--> statement-breakpoint
ALTER TABLE `user` ADD `last_name` text;--> statement-breakpoint
ALTER TABLE `user` ADD `coins` integer DEFAULT 0;--> statement-breakpoint
ALTER TABLE `user` ADD `phone` text;--> statement-breakpoint
ALTER TABLE `user` ADD `attending_event` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `user` ADD `schedule_role_pool` text DEFAULT 'None';--> statement-breakpoint
ALTER TABLE `user` ADD `role_preferences` text;--> statement-breakpoint
ALTER TABLE `user` ADD `arriving_time` text;--> statement-breakpoint
ALTER TABLE `user` ADD `leaving_time` text;--> statement-breakpoint
ALTER TABLE `user` ADD `matches_scouted` integer DEFAULT 0;--> statement-breakpoint
ALTER TABLE `user` ADD `matches_scheduled` integer DEFAULT 0;