/*
 * Dino Runner - a small terminal game written in standard C.
 * Controls: J = jump, Enter = run, Q = quit.
 * Compile: gcc dino_runner.c -o dino_runner
 */

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <ctype.h>

#define TRACK_LENGTH 24
#define JUMP_HEIGHT 3

static void draw_track(int obstacle_position, int jumping, int score) {
    int i;

    printf("\n\n  DINO RUNNER                         SCORE: %d\n", score);
    printf("  ----------------------------------------\n");

    /* Draw the dinosaur above the track while jumping. */
    if (jumping) {
        printf("                 ^_^\n");
        printf("                  |\n");
    } else {
        printf("  ^_^\n");
        printf("   |\n");
    }

    printf("  ");
    for (i = 0; i < TRACK_LENGTH; i++) {
        if (i == obstacle_position) {
            printf("|"); /* cactus */
        } else {
            printf(" ");
        }
    }
    printf("\n  ========================================\n");
    printf("  J = jump   Enter = run   Q = quit\n");
}

int main(void) {
    int score = 0;
    int obstacle_position = TRACK_LENGTH - 1;
    int jumping;
    int game_over = 0;
    char input[32];

    srand((unsigned int)time(NULL));

    printf("========================================\n");
    printf("              DINO RUNNER\n");
    printf("========================================\n");
    printf("Avoid the cactus and survive as long as you can!\n");
    printf("Press Enter to start...");
    (void)getchar();

    while (!game_over) {
        int obstacle_speed;

        jumping = 0;
        draw_track(obstacle_position, jumping, score);

        printf("\nYour move: ");
        if (fgets(input, sizeof(input), stdin) == NULL) {
            break;
        }

        if (tolower((unsigned char)input[0]) == 'q') {
            printf("\nYou ended the run. Final score: %d\n", score);
            return 0;
        }

        if (tolower((unsigned char)input[0]) == 'j') {
            jumping = 1;
            printf("\n  The dino jumps!\n");
        }

        /* A collision occurs if the cactus reaches the dino while it is
           not jumping. */
        if (obstacle_position <= 2 && !jumping) {
            game_over = 1;
            break;
        }

        score += 1;

        /* Move the cactus toward the dinosaur. */
        obstacle_speed = (score % 8 == 0) ? 2 : 1;
        obstacle_position -= obstacle_speed;

        if (obstacle_position < 0) {
            obstacle_position = TRACK_LENGTH - 1;
            /* Occasionally place the next cactus a little closer. */
            if (rand() % 4 == 0) {
                obstacle_position -= 2;
            }
        }
    }

    printf("\n\n  GAME OVER! The cactus caught your dino.\n");
    printf("  Final score: %d\n", score);
    printf("  Thanks for playing Dino Runner!\n");

    return 0;
}
