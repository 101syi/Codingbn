import { useEffect, useState } from 'react';
import { Button } from '../@/components/ui/button';
import Header from './Header';
import Footer from './Footer';
import SlotSelectDisplay from './SlotSelectDisplay';

const TEAM_SIZE = 2;

function buildSlotsFromTeam() {
  return Array(TEAM_SIZE).fill(null);
}

export default function ComparePage() {
  const [slots, setSlots] = useState(() => buildSlotsFromTeam());
  const [resetKey, setResetKey] = useState(0);

  const selectedIds = slots.filter((id) => id !== null);

  function handleSelectPokemon(slotIndex, pokemon) {
    const id = pokemon?.id ?? pokemon;
    if (!id) return;
    const alreadyUsed = slots.some((id, idx) => idx !== slotIndex && id === pokemon.id);
    if (alreadyUsed) return;
    const nextSlots = slots.map((slotID, idx) => (idx === slotIndex ? id : slotID));
    setSlots(nextSlots);
  }
  function handleRemoveSlot(slotIndex) {
    const nextSlots = slots.map((slotID, idx) => (idx === slotIndex ? null : slotID));
    setSlots(nextSlots);
  }
  function resetTeamSlots(){
    const emptySlots = Array(TEAM_SIZE).fill(null);
    setSlots(emptySlots);
    setResetKey((k) => k + 1);
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="flex-1 p-4 max-w-5xl mx-auto w-full space-y-4 mt-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Compare Pokemon</h1>
          <Button 
          type="button"
          onClick={resetTeamSlots}>Reset Selection</Button>
        </div>

        <SlotSelectDisplay
          key={resetKey}
          slots={slots}
          rosterLimit={1000}
          preventDuplicates={true}
          selectedIds={selectedIds}
          showCardTeamButton={false}
          onSelectPokemon={handleSelectPokemon}
          onRemoveSlot={handleRemoveSlot}
        />        
      </section>

      <Footer />
    </main>
  );
}
