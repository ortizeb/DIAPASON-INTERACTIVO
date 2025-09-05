document.addEventListener('DOMContentLoaded', () => {
    const fretboardContainer = document.getElementById('fretboard-container');
    const tuningSelect = document.getElementById('tuningSelect');
    const rootNoteSelect = document.getElementById('rootNote');
    const scaleTypeSelect = document.getElementById('scaleType');
    const showNotesButton = document.getElementById('showNotes');
    const clearFretboardButton = document.getElementById('clearFretboard');

    let fretboardWrapper = document.getElementById('fretboard-wrapper');
    if (!fretboardWrapper) {
        fretboardWrapper = document.createElement('div');
        fretboardWrapper.id = 'fretboard-wrapper';
        fretboardContainer.parentNode.insertBefore(fretboardWrapper, fretboardContainer);
        fretboardWrapper.appendChild(fretboardContainer);
    }
    
    // Definiciones de afinaciones populares (sin cambios)
    const tunings = {
        'standard': ['E', 'A', 'D', 'G', 'B', 'E'],
        'dropD': ['D', 'A', 'D', 'G', 'B', 'E'],
        'dadgad': ['D', 'A', 'D', 'G', 'A', 'D'],
        'dropC': ['C', 'G', 'C', 'F', 'A', 'D'],
        'standardD': ['D', 'G', 'C', 'F', 'A', 'D'],
        'openC': ['C', 'G', 'C', 'G', 'C', 'E'],
        'standardC': ['C', 'F', 'A#', 'D#', 'G', 'C'],
        'standardB': ['B', 'E', 'A', 'D', 'F#', 'B'],
        'dropA': ['A', 'E', 'A', 'D', 'F#', 'B'],
        'openG': ['D', 'G', 'D', 'G', 'B', 'D']
    };

    const chromaticScale = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

    // Definiciones de escalas e intervalos (sin cambios)
    const scales = {
        'major': { intervals: [0, 2, 4, 5, 7, 9, 11], names: ['T', '2', '3', '4', '5', '6', '7'] },
        'minor': { intervals: [0, 2, 3, 5, 7, 8, 10], names: ['T', '2', 'm3', '4', '5', 'm6', 'm7'] },
        'harmonicMinor': { intervals: [0, 2, 3, 5, 7, 8, 11], names: ['T', '2', 'm3', '4', '5', 'm6', '7'] },
        'melodicMinor': { intervals: [0, 2, 3, 5, 7, 9, 11], names: ['T', '2', 'm3', '4', '5', '6', '7'] },
        
        'ionian': { intervals: [0, 2, 4, 5, 7, 9, 11], names: ['T', '2', '3', '4', '5', '6', '7'] },
        'dorian': { intervals: [0, 2, 3, 5, 7, 9, 10], names: ['T', '2', 'm3', '4', '5', '6', 'm7'] },
        'phrygian': { intervals: [0, 1, 3, 5, 7, 8, 10], names: ['T', 'm2', 'm3', '4', '5', 'm6', 'm7'] },
        'lydian': { intervals: [0, 2, 4, 6, 7, 9, 11], names: ['T', '2', '3', '#4', '5', '6', '7'] },
        'mixolydian': { intervals: [0, 2, 4, 5, 7, 9, 10], names: ['T', '2', '3', '4', '5', '6', 'm7'] },
        'aeolian': { intervals: [0, 2, 3, 5, 7, 8, 10], names: ['T', '2', 'm3', '4', '5', 'm6', 'm7'] },
        'locrian': { intervals: [0, 1, 3, 5, 6, 8, 10], names: ['T', 'm2', 'm3', '4', 'b5', 'm6', 'm7'] },
        
        'pentatonicMajor': { intervals: [0, 2, 4, 7, 9], names: ['T', '2', '3', '5', '6'] },
        'pentatonicMinor': { intervals: [0, 3, 5, 7, 10], names: ['T', 'm3', '4', '5', 'm7'] },
        'blues': { intervals: [0, 3, 5, 6, 7, 10], names: ['T', 'm3', '4', 'b5', '5', 'm7'] },

        'chromatic': { intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], names: ['T', 'm2', 'M2', 'm3', 'M3', 'P4', 'A4', 'P5', 'm6', 'M6', 'm7', 'M7'] },
        'wholeTone': { intervals: [0, 2, 4, 6, 8, 10], names: ['T', '2', '3', '#4', '#5', 'm7'] },
        'diminishedHT': { intervals: [0, 1, 3, 4, 6, 7, 9, 10], names: ['T', 'm2', 'm3', '3', 'b5', '5', '6', 'm7'] },
        'diminishedTH': { intervals: [0, 2, 3, 5, 6, 8, 9, 11], names: ['T', '2', 'm3', '4', 'b5', 'b6', 'm7', 'M7'] },
        
        'phrygianDominant': { intervals: [0, 1, 4, 5, 7, 8, 10], names: ['T', 'm2', '3', '4', '5', 'm6', 'm7'] },
        'hungarianMinor': { intervals: [0, 2, 3, 6, 7, 8, 11], names: ['T', '2', 'm3', '#4', '5', 'm6', '7'] },
        'hungarianMajor': { intervals: [0, 3, 4, 6, 7, 9, 10], names: ['T', 'm3', '3', '#4', '5', '6', 'm7'] },
        'neapolitanMinor': { intervals: [0, 1, 3, 5, 7, 8, 11], names: ['T', 'm2', 'm3', '4', '5', 'm6', '7'] },
        'neapolitanMajor': { intervals: [0, 1, 3, 5, 7, 9, 11], names: ['T', 'm2', 'm3', '4', '5', '6', '7'] },
        'doubleHarmonic': { intervals: [0, 1, 4, 5, 7, 8, 11], names: ['T', 'm2', '3', '4', '5', 'm6', '7'] },
        'enigmatic': { intervals: [0, 1, 4, 6, 8, 10, 11], names: ['T', 'm2', '3', '#4', '#5', '#6', '7'] },
        'hirajoshi': { intervals: [0, 2, 3, 7, 8], names: ['T', '2', 'm3', '5', 'm6'] },
        'inSen': { intervals: [0, 1, 5, 7, 10], names: ['T', 'm2', '4', '5', 'm7'] },
        'kumoi': { intervals: [0, 2, 3, 7, 9], names: ['T', '2', 'm3', '5', '6'] },
        'yo': { intervals: [0, 2, 5, 7, 9], names: ['T', '2', '4', '5', '6'] },

        'bebopMajor': { intervals: [0, 2, 4, 5, 7, 8, 9, 11], names: ['T', '2', '3', '4', '5', '#5', '6', '7'] },
        'bebopMinor': { intervals: [0, 2, 3, 5, 7, 8, 9, 10], names: ['T', '2', 'm3', '4', '5', 'm6', '6', 'm7'] },
        'bebopDominant': { intervals: [0, 2, 4, 5, 7, 9, 10, 11], names: ['T', '2', '3', '4', '5', '6', 'm7', '7'] },
        'altered': { intervals: [0, 1, 3, 4, 6, 8, 10], names: ['T', 'm2', 'm3', 'm4', 'b5', 'm6', 'm7'] },
        'mixolydianb6': { intervals: [0, 2, 4, 5, 7, 8, 10], names: ['T', '2', '3', '4', '5', 'm6', 'm7'] },
        'mixolydianb2b6': { intervals: [0, 1, 4, 5, 7, 8, 10], names: ['T', 'm2', '3', '4', '5', 'm6', 'm7'] },
        'lydianAugmented': { intervals: [0, 2, 4, 6, 8, 9, 11], names: ['T', '2', '3', '#4', '#5', '6', '7'] },
        'lydianb7': { intervals: [0, 2, 4, 6, 7, 9, 10], names: ['T', '2', '3', '#4', '5', '6', 'm7'] },
        'lydianDominant': { intervals: [0, 2, 4, 6, 7, 9, 10], names: ['T', '2', '3', '#4', '5', '6', 'm7'] },
    };

    function getNoteAtFret(openStringNote, fretNumber) {
        const openStringIndex = chromaticScale.indexOf(openStringNote);
        const noteIndex = (openStringIndex + fretNumber) % 12;
        return chromaticScale[noteIndex];
    }

    function generateFretboard() {
        fretboardContainer.innerHTML = '';
        const currentTuning = tunings[tuningSelect.value];
        const numFrets = 24;

        for (let i = 0; i < currentTuning.length; i++) {
            const stringDiv = document.createElement('div');
            stringDiv.classList.add('string');

            const openFret = document.createElement('div');
            openFret.classList.add('fret', 'open-fret');
            openFret.dataset.fret = 0;
            openFret.dataset.note = currentTuning[i];
            openFret.dataset.stringIndex = i;

            const noteDisplayOpen = document.createElement('div');
            noteDisplayOpen.classList.add('note-display');
            noteDisplayOpen.textContent = currentTuning[i];
            openFret.appendChild(noteDisplayOpen);
            stringDiv.appendChild(openFret);

            // Generar trastes del 1 al numFrets (inclusive)
            for (let fret = 1; fret <= numFrets; fret++) {
                const fretDiv = document.createElement('div');
                fretDiv.classList.add('fret');
                fretDiv.dataset.fret = fret;
                fretDiv.dataset.stringIndex = i;
                fretDiv.dataset.note = getNoteAtFret(currentTuning[i], fret);

                const noteInfo = document.createElement('span');
                noteInfo.classList.add('fret-note-info');
                fretDiv.appendChild(noteInfo);

                stringDiv.appendChild(fretDiv);
            }
            fretboardContainer.appendChild(stringDiv);
        }
    }


    function displayScaleNotes() {
        clearFretboard();

        const rootNote = rootNoteSelect.value;
        const selectedScale = scales[scaleTypeSelect.value];
        const rootIndex = chromaticScale.indexOf(rootNote);

        const fretElements = document.querySelectorAll('.fret');
        fretElements.forEach(fretDiv => {
            const fretNumber = parseInt(fretDiv.dataset.fret);
            const noteAtFret = fretDiv.dataset.note;

            if (fretNumber === 0) {
                const existingDisplay = fretDiv.querySelector('.note-display');
                if (existingDisplay) {
                    existingDisplay.textContent = noteAtFret;
                    existingDisplay.classList.remove('interval-1', 'interval-2', 'interval-3', 'interval-4', 'interval-5', 'interval-6', 'interval-7');
                    existingDisplay.style.backgroundColor = '';
                    existingDisplay.style.color = '';
                }
                return;
            }

            const noteIndex = (chromaticScale.indexOf(noteAtFret) - rootIndex + 12) % 12;
            const intervalIndex = selectedScale.intervals.indexOf(noteIndex);

            if (intervalIndex !== -1) {
                let noteDisplay = fretDiv.querySelector('.note-display');
                if (!noteDisplay) {
                    noteDisplay = document.createElement('div');
                    noteDisplay.classList.add('note-display');
                    fretDiv.appendChild(noteDisplay);
                }
                noteDisplay.textContent = selectedScale.names[intervalIndex];
                noteDisplay.classList.add(`interval-${intervalIndex + 1}`);
            }
        });
    }

    function clearFretboard() {
        const fretElements = document.querySelectorAll('.fret');
        fretElements.forEach(fretDiv => {
            const fretNumber = parseInt(fretDiv.dataset.fret);
            const noteDisplay = fretDiv.querySelector('.note-display');

            if (noteDisplay) {
                if (fretNumber === 0) {
                    noteDisplay.classList.remove('interval-1', 'interval-2', 'interval-3', 'interval-4', 'interval-5', 'interval-6', 'interval-7');
                    noteDisplay.textContent = fretDiv.dataset.note;
                    noteDisplay.style.backgroundColor = '';
                    noteDisplay.style.color = '';
                } else {
                    noteDisplay.remove();
                }
            }
        });
    }

    fretboardContainer.addEventListener('click', (event) => {
        const target = event.target.closest('.fret');
        if (!target) return;

        const fret = parseInt(target.dataset.fret);
        const note = target.dataset.note;
        const stringIndex = parseInt(target.dataset.stringIndex);
        const currentTuning = tunings[tuningSelect.value];
        const openStringNote = currentTuning[stringIndex];

        const rootIndex = chromaticScale.indexOf(rootNoteSelect.value);
        const noteIndex = (chromaticScale.indexOf(note) - rootIndex + 12) % 12;

        const selectedScale = scales[scaleTypeSelect.value];
        const isNoteInScale = selectedScale.intervals.includes(noteIndex);

        let intervalName = '';
        if (isNoteInScale) {
            const intervalPosition = selectedScale.intervals.indexOf(noteIndex);
            intervalName = selectedScale.names[intervalPosition];
        } else {
            const allIntervals = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
            const allIntervalNames = ['T', 'm2', 'M2', 'm3', 'M3', 'P4', 'TT/d5', 'P5', 'm6', 'M6', 'm7', 'M7'];
            const genericIntervalIndex = allIntervals.indexOf(noteIndex);
            intervalName = allIntervalNames[genericIntervalIndex];
        }

        alert(`Traste: ${fret}\nCuerda: ${stringIndex + 1} (${openStringNote})\nNota: ${note}\nIntervalo con respecto a ${rootNoteSelect.value}: ${intervalName}`);
    });

    fretboardContainer.addEventListener('mouseover', (event) => {
        const target = event.target.closest('.fret');
        if (!target || (parseInt(target.dataset.fret) === 0 && target.querySelector('.note-display'))) return;
        
        const note = target.dataset.note;
        const noteInfoSpan = target.querySelector('.fret-note-info');
        if (noteInfoSpan) {
            noteInfoSpan.textContent = note;
            noteInfoSpan.style.opacity = '1';
        }
    });

    fretboardContainer.addEventListener('mouseout', (event) => {
        const target = event.target.closest('.fret');
        if (!target) return;
        const noteInfoSpan = target.querySelector('.fret-note-info');
        if (noteInfoSpan) {
            noteInfoSpan.style.opacity = '0';
        }
    });

    showNotesButton.addEventListener('click', displayScaleNotes);
    clearFretboardButton.addEventListener('click', clearFretboard);
    tuningSelect.addEventListener('change', generateFretboard);

    generateFretboard();
});