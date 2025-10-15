  let correctCount = 0;
      let wrongCount = 0;
      let matched = new Set();
      let draggedElement = null;

      const wordContainers = document.querySelectorAll(".word-container");
      const dropZones = document.querySelectorAll(".drop-zone");
      const feedback = document.getElementById("feedback");
      const correctDisplay = document.getElementById("correct");
      const wrongDisplay = document.getElementById("wrong");
      const remainingDisplay = document.getElementById("remaining");

      // Drag events for word containers
      wordContainers.forEach((container) => {
        container.addEventListener("dragstart", function (e) {
          if (!this.classList.contains("matched")) {
            draggedElement = this;
            this.classList.add("dragging");
            e.dataTransfer.effectAllowed = "move";
          }
        });

        container.addEventListener("dragend", function (e) {
          this.classList.remove("dragging");
        });
      });

      // Drop events for drop zones
      dropZones.forEach((zone) => {
        zone.addEventListener("dragover", function (e) {
          e.preventDefault();
          if (!this.classList.contains("filled")) {
            this.classList.add("drag-over");
          }
        });

        zone.addEventListener("dragleave", function (e) {
          this.classList.remove("drag-over");
        });

        zone.addEventListener("drop", function (e) {
          e.preventDefault();
          this.classList.remove("drag-over");

          if (!draggedElement) return;

          // Check if zone is already filled
          if (this.classList.contains("filled")) {
            return;
          }

          const draggedPart = draggedElement.getAttribute("data-part");
          const zonePart = this.getAttribute("data-part");

          if (draggedPart === zonePart) {
            // Correct match!
            const word = draggedElement.textContent.trim();
            this.innerHTML = "";

            // Add letters to drop zone
            for (let letter of word) {
              const letterDiv = document.createElement("div");
              letterDiv.className = "drop-zone-letter";
              letterDiv.textContent = letter;
              this.appendChild(letterDiv);
            }

            this.classList.add("filled");
            draggedElement.classList.add("matched");
            matched.add(zonePart);
            correctCount++;
            correctDisplay.textContent = correctCount;
            remainingDisplay.textContent = 5 - matched.size;

            feedback.textContent =
              "🎉 Perfect! " + zonePart.toUpperCase() + " matched!";
            feedback.style.color = "#4CAF50";

            if (matched.size === 5) {
              setTimeout(() => {
                feedback.textContent =
                  "🏆 Amazing! You matched all body parts! 🏆";
                feedback.style.color = "#FFD700";
              }, 500);
            }
          } else {
            // Wrong match
            wrongCount++;
            wrongDisplay.textContent = wrongCount;
            this.classList.add("wrong");

            feedback.textContent = "❌ Oops! Wrong body part!";
            feedback.style.color = "#FF6B6B";

            setTimeout(() => {
              this.classList.remove("wrong");
            }, 500);
          }

          draggedElement = null;
        });
      });

      function resetGame() {
        correctCount = 0;
        wrongCount = 0;
        matched.clear();

        correctDisplay.textContent = "0";
        wrongDisplay.textContent = "0";
        remainingDisplay.textContent = "5";

        wordContainers.forEach((container) => {
          container.classList.remove("matched");
        });

        dropZones.forEach((zone) => {
          zone.classList.remove("filled", "wrong");
          zone.innerHTML = '<span class="drop-zone-label"></span>';
        });

        feedback.textContent = "👆 Drag whole words to match body parts!";
        feedback.style.color = "#FF6B6B";
      }