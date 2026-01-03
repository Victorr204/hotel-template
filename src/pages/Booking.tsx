import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Users, Minus, Plus, Check } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const rooms = [
  { id: "deluxe", name: "Deluxe Room", price: 299 },
  { id: "executive", name: "Executive Suite", price: 499 },
  { id: "presidential", name: "Presidential Suite", price: 999 },
];

const BookingPage = () => {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [selectedRoom, setSelectedRoom] = useState("");
  const [guests, setGuests] = useState(2);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const selectedRoomData = rooms.find(r => r.id === selectedRoom);
  const nights = checkIn && checkOut 
    ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const total = selectedRoomData ? selectedRoomData.price * nights : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut || !selectedRoom) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Booking request submitted! We'll confirm your reservation shortly.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-20 lg:pb-32">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase mb-4 block">
              Reservations
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Book Your Stay
            </h1>
            <p className="text-muted-foreground text-lg">
              Reserve your luxury experience at Aurum Hotel & Resort.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Dates & Room */}
                <div className="bg-card p-8 rounded-sm border border-border">
                  <h2 className="font-display text-2xl text-foreground mb-6">
                    Stay Details
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Check-in */}
                    <div>
                      <label className="block text-sm text-foreground mb-2">Check-in Date *</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !checkIn && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkIn ? format(checkIn, "PPP") : "Select date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkIn}
                            onSelect={setCheckIn}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Check-out */}
                    <div>
                      <label className="block text-sm text-foreground mb-2">Check-out Date *</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !checkOut && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {checkOut ? format(checkOut, "PPP") : "Select date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={checkOut}
                            onSelect={setCheckOut}
                            disabled={(date) => date < (checkIn || new Date())}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Room Type */}
                    <div>
                      <label className="block text-sm text-foreground mb-2">Room Type *</label>
                      <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a room" />
                        </SelectTrigger>
                        <SelectContent>
                          {rooms.map((room) => (
                            <SelectItem key={room.id} value={room.id}>
                              {room.name} - ${room.price}/night
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-sm text-foreground mb-2">Guests</label>
                      <div className="flex items-center gap-4 bg-background border border-border rounded-sm px-4 h-10">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <button
                          type="button"
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="p-1 hover:text-primary transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{guests}</span>
                        <button
                          type="button"
                          onClick={() => setGuests(Math.min(6, guests + 1))}
                          className="p-1 hover:text-primary transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="bg-card p-8 rounded-sm border border-border">
                  <h2 className="font-display text-2xl text-foreground mb-6">
                    Guest Information
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm text-foreground mb-2">First Name *</label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                        required
                        className="bg-background"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-2">Last Name *</label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                        required
                        className="bg-background"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-2">Email *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="bg-background"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-2">Phone</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-background"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                  </div>
                </div>

                <Button variant="luxury" size="xl" type="submit" className="w-full md:w-auto">
                  Complete Reservation
                </Button>
              </form>
            </motion.div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-card p-8 rounded-sm border border-border sticky top-32">
                <h2 className="font-display text-2xl text-foreground mb-6">
                  Booking Summary
                </h2>

                {selectedRoomData && checkIn && checkOut ? (
                  <>
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Room</span>
                        <span className="text-foreground">{selectedRoomData.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Check-in</span>
                        <span className="text-foreground">{format(checkIn, "MMM d, yyyy")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Check-out</span>
                        <span className="text-foreground">{format(checkOut, "MMM d, yyyy")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Nights</span>
                        <span className="text-foreground">{nights}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Guests</span>
                        <span className="text-foreground">{guests}</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">${selectedRoomData.price} × {nights} nights</span>
                        <span className="text-foreground">${selectedRoomData.price * nights}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-4">
                        <span className="text-muted-foreground">Taxes & Fees</span>
                        <span className="text-foreground">${Math.round(total * 0.15)}</span>
                      </div>
                      <div className="flex justify-between font-display text-lg">
                        <span className="text-foreground">Total</span>
                        <span className="text-primary">${Math.round(total * 1.15)}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        Free cancellation up to 48h before
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        Best rate guarantee
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" />
                        No prepayment required
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Select your dates and room type to see the booking summary.
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookingPage;
