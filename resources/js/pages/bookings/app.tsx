import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import axios from "axios";
import React, { useEffect, useState } from "react";

interface Booking {
  id: number;
  customer_name: string;
  place: string;
  date: string;
  time: string;
  people: number;
}

interface FormData {
  customer_name: string;
  place: string;
  date: string;
  time: string;
  people: number;
}

export default function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [form, setForm] = useState<FormData>({
    customer_name: "",
    place: "",
    date: "",
    time: "",
    people: 1,
  });

  useEffect(() => {
    axios.get("/api/bookings").then((res) => setBookings(res.data));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await axios.post("/api/bookings", form);
    const res = await axios.get("/api/bookings");
    setBookings(res.data);
  };

  // helper untuk handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "people" ? Number(value) : value,
    });
  };

  return (
    <div className="mx-auto max-w-2xl py-10">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Buat Booking Baru</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              name="customer_name"
              type="text"
              placeholder="Nama"
              className="rounded border p-2"
              value={form.customer_name}
              onChange={handleChange}
            />
            <input
              name="place"
              type="text"
              placeholder="Tempat"
              className="rounded border p-2"
              value={form.place}
              onChange={handleChange}
            />
            <input
              name="date"
              type="date"
              className="rounded border p-2"
              value={form.date}
              onChange={handleChange}
            />
            <input
              name="time"
              type="time"
              className="rounded border p-2"
              value={form.time}
              onChange={handleChange}
            />
            <input
              name="people"
              type="number"
              placeholder="Jumlah orang"
              className="rounded border p-2"
              value={form.people}
              onChange={handleChange}
            />
            <Button type="submit">Booking</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {bookings.map((b) => (
          <Card key={b.id}>
            <CardHeader>
              <CardTitle>{b.place}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{b.customer_name}</p>
              <p>
                {b.date} - {b.time}
              </p>
              <p>{b.people} orang</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
