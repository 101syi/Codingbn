import { useEffect, useState } from 'react';
import { Button } from '../@/components/ui/button';
import Header from './Header';
import Footer from './Footer';
import SlotSelectDisplay from './SlotSelectDisplay';
import {readSavedTeam,
  writeSavedTeam,
  clearSavedTeam} from './pokemonLocalStore';

const TEAM_SIZE = 6;

function buildSlotsFromTeam({ teamIds = [] }, prevSlots = null) {
  const next = Array(TEAM_SIZE).fill(null);
  const remaining = [...teamIds];

  if (Array.isArray(prevSlots)) {
    prevSlots.forEach((id, idx) => {
      if (id && remaining.includes(id)) {
        next[idx] = id;
        remaining.splice(remaining.indexOf(id), 1);
      }
    });
  }

  let cursor = 0;
  for (const id of remaining) {
    while (cursor < TEAM_SIZE && next[cursor] !== null) cursor += 1;
    if (cursor < TEAM_SIZE) next[cursor] = id;
  }
  return { slots: next };
}

export default function TeamBuilderPage() {
  const [teamState, setTeamState] = useState(() => readSavedTeam());
  const [slots, setSlots] = useState(() => buildSlotsFromTeam(readSavedTeam()).slots);
  const [resetKey, setResetKey] = useState(0);

  function syncTeam(nextSlots) {
    const teamIds = nextSlots.filter((id) => typeof id === "number");
    const saved = writeSavedTeam({ teamIds });
    setSlots(nextSlots);
    setTeamState(saved);
  }
  function handleSelectPokemon(slotIndex, pokemon) {
    const alreadyUsed = slots.some((id, idx) => idx !== slotIndex && id === pokemon.id);
    if (alreadyUsed) return;
    const nextSlots = slots.map((id, i) => (i === slotIndex ? pokemon.id : id));
    syncTeam(nextSlots);
  }
  function handleRemoveSlot(slotIndex) {
    const nextSlots = slots.map((id, i) => (i === slotIndex ? null : id));
    syncTeam(nextSlots);
  }
  function resetTeamSlots(){
    clearSavedTeam();
    const emptySlots = Array(TEAM_SIZE).fill(null);
    setSlots(emptySlots);
    setTeamState({ teamIds: [] });
    setResetKey((k) => k + 1);
  }

  const filledCount = slots.filter(Boolean).length;

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="flex-1 p-4 max-w-5xl mx-auto w-full space-y-4 mt-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold dark:text-white">Pokemon Team Member</h1>
          <div className='flex flex-col gap-2'>
            <span className="text-sm text-muted-foreground">
            {filledCount} / {TEAM_SIZE} slots filled
          </span>
          <Button 
          type="button"
          onClick={resetTeamSlots}>Reset Team</Button>
          </div>
          
        </div>

        <SlotSelectDisplay
          key={resetKey}
          slots={slots}
          rosterLimit={1000}
          preventDuplicates={true}
          selectedIds={teamState.teamIds}
          showCardTeamButton={false}
          onSelectPokemon={handleSelectPokemon}
          onRemoveSlot={handleRemoveSlot}
        />        
      </section>

      <Footer />
    </main>
  );
}
