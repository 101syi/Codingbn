import { useEffect, useState } from "react";
import { Skeleton } from "../@/components/ui/skeleton";
import { Card } from "../@/components/ui/card";
import { Button } from "../@/components/ui/button";
import CardDisplay from "./CardDisplay";
import { fetchAllPokemon } from "./pokemonAPI";

export default function SlotSelectDisplay({
  slots,
  rosterLimit,
  onSelectPokemon, onRemoveSlot,
  preventDuplicates = false,
  gridClassName = "grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
  slotLabelPrefix = "Slot",
  showCardTeamButton = false,
  selectedIds = [], onCardTeamToggle,
}) {
    const [activeSlot, setActiveSlot] = useState(null);
    const [query, setQuery] = useState("");
    const [roster, setRoster] = useState([]);
    const [rosterLoading, setRosterLoading] = useState(false);

  useEffect(() => {
    if (activeSlot == null || roster.length > 0) return;
    let ignore =false;
        
    async function loadRoster() {
        setRosterLoading(true);
        try {
            const list = await fetchAllPokemon(rosterLimit);
            if (!ignore) setRoster(list);
        } catch (err) {
            console.error("Roster load error:", err);
        } finally {
            if (!ignore) setRosterLoading(false);
        }
    }
    loadRoster();
    return () =>{ignore = true;};
  }, [activeSlot, roster.length]);

  const q = query.trim().toLowerCase().replace(/^#/, "");
  const filteredRoster = !q
    ? roster
    : roster.filter(
        (p) => p.name.toLowerCase().includes(q) || String(p.id) === q
      );

  const usedInOtherSlots = preventDuplicates
    ? slots.filter((id, idx) => typeof id === "number" && idx !== activeSlot)
    : [];

  const availableRoster = preventDuplicates
    ? filteredRoster.filter((pokemon) => !usedInOtherSlots.includes(pokemon.id))
    : filteredRoster;

  function openSlot(index) {
    setActiveSlot(index);
    setQuery("");
  }
  function handlePick(index, pokemon) {
    onSelectPokemon(index, pokemon);
    setActiveSlot(null);
    setQuery("");
  }
  function handleRemove(index) {
    onRemoveSlot(index);
    if (activeSlot === index) {
      setActiveSlot(null);
      setQuery("");
    }
  }

  return (
    <div className={gridClassName}>
      {slots.map((pokemonId, index) => {
        const isPicking = activeSlot === index;
        const member = pokemonId
          ? roster.find((item) => item.id === pokemonId) ?? {
              id: pokemonId,
              name: `#${pokemonId}`,
            }
          : null;

        return (
          <Card
            key={index}
            className="p-4 space-y-3 aspect-3/5 flex flex-col justify-between"
          >
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Button type="button" onClick={() => openSlot(index)}>
                {member ? "Change" : "Add"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!member && !isPicking}
                onClick={() => handleRemove(index)}
              >
                Remove
              </Button>
            </div>

            {isPicking ? (
              <div className="flex flex-col h-full gap-2 min-h-0">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or #..."
                    autoFocus
                    className="w-full rounded-md border px-3 py-1.5 text-sm"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveSlot(null)}
                  >
                    Cancel
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto divide-y rounded-md border">
                  {rosterLoading ? (
                    <p className="p-3 text-sm text-muted-foreground">Loading names...</p>
                  ) : availableRoster.length === 0 ? (
                    <p className="p-3 text-sm text-muted-foreground">No match.</p>
                  ) : (
                    availableRoster.map((pokemon) => (
                      <button
                        key={pokemon.id}
                        type="button"
                        onClick={() => handlePick(index, pokemon)}
                        className="w-full flex items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted capitalize"
                      >
                        <span>{pokemon.name}</span>
                        <span className="text-muted-foreground">#{pokemon.id}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : member ? (
              <div className="flex-1 flex-col min-h-0 overflow-hidden space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    {slotLabelPrefix} {index + 1}
                  </span>
                </div>
                <div>
                    <CardDisplay
                    pokemon={member}
                    selected={selectedIds.includes(member.id)}
                    onTeamToggle={onCardTeamToggle}
                    showTeamButton={showCardTeamButton}
                    />
                </div>
              </div>
            ) : (
              <div className="space-y-3 my-auto">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-6 w-28" />
                <Skeleton className="h-24 w-24 mx-auto rounded-md" />
                <Skeleton className="h-4 w-24" />
              </div>
            )}

            
          </Card>
        );
      })}
    </div>
  );
}
