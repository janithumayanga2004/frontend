import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  Leaf,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useToast } from "@/hooks/use-toast";
import { useRole } from "@/hooks/useRole";
import {
  harvestApi,
  estateApi,
  categoryApi,
  divisionApi,
} from "@/services/api";

import type { Harvest, Estate, Category, Division } from "@/types/api";

const Harvests = () => {
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [estates, setEstates] = useState<Estate[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Harvest | null>(null);

  const [estateId, setEstateId] = useState("");
  const [divisionId, setDivisionId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [quantity, setQuantity] = useState<number>(0);
  const [date, setDate] = useState("");

  const { toast } = useToast();
  const { canCreate, canEdit, canDelete } = useRole();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [h, e, c, d] = await Promise.all([
        harvestApi.getAll(),
        estateApi.getAll(),
        categoryApi.getAll(),
        divisionApi.getAll(),
      ]);
      setHarvests(h.data);
      setEstates(e.data);
      setCategories(c.data);
      setDivisions(d.data);
    } catch {
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // ---------- ADD / UPDATE ----------
  const handleSubmit = async () => {
    if (!estateId || !divisionId || !categoryId || !date) {
      toast({
        title: "Validation error",
        description: "All fields required",
        variant: "destructive",
      });
      return;
    }

    const payload = { estateId, divisionId, categoryId, quantity, date };

    try {
      if (editing) {
        await harvestApi.update(editing._id, payload);
        toast({ title: "Harvest updated" });
      } else {
        await harvestApi.create(payload);
        toast({ title: "Harvest recorded" });
      }
      setOpen(false);
      resetForm();
      fetchAll();
    } catch {
      toast({
        title: "Error",
        description: "Operation failed",
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setEstateId("");
    setDivisionId("");
    setCategoryId("");
    setQuantity(0);
    setDate("");
    setEditing(null);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id: string) => {
    try {
      await harvestApi.delete(id);
      toast({ title: "Harvest deleted" });
      fetchAll();
    } catch {
      toast({
        title: "Error",
        description: "Delete failed",
        variant: "destructive",
      });
    }
  };

  // ---------- SEARCH ----------
  const filteredHarvests = harvests.filter(
    (h) =>
      h.quantity.toString().includes(searchQuery) ||
      new Date(h.date).toLocaleDateString().includes(searchQuery)
  );

  const estateName = (id: string) =>
    estates.find((e) => e._id === id)?.estateName || "Unknown";

  const categoryName = (id: string) =>
    categories.find((c) => c._id === id)?.name || "Unknown";

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Harvests</h1>
          <p className="text-muted-foreground">Track harvest records</p>
        </div>

        {canCreate && (
          <Button onClick={() => setOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Record Harvest
          </Button>
        )}
      </div>

      {/* SEARCH */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Search harvests..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Estate</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Date</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredHarvests.map((h, i) => (
            <TableRow key={h._id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-success" />
                {estateName(h.estateId)}
              </TableCell>
              <TableCell>{categoryName(h.categoryId)}</TableCell>
              <TableCell>{h.quantity} kg</TableCell>
              <TableCell>
                {new Date(h.date).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {canEdit && (
                      <DropdownMenuItem
                        onClick={() => {
                          setEditing(h);
                          setEstateId(h.estateId);
                          setDivisionId(h.divisionId);
                          setCategoryId(h.categoryId);
                          setQuantity(h.quantity);
                          setDate(h.date.split("T")[0]);
                          setOpen(true);
                        }}
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                    )}
                    {canDelete && (
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(h._id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Update Harvest" : "Record Harvest"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <select
              className="w-full border p-2 rounded"
              value={estateId}
              onChange={(e) => setEstateId(e.target.value)}
            >
              <option value="">Select estate</option>
              {estates.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.estateName}
                </option>
              ))}
            </select>

            <select
              className="w-full border p-2 rounded"
              value={divisionId}
              onChange={(e) => setDivisionId(e.target.value)}
            >
              <option value="">Select division</option>
              {divisions.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.divisionName}
                </option>
              ))}
            </select>

            <select
              className="w-full border p-2 rounded"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>

            <Input
              type="number"
              placeholder="Quantity (kg)"
              value={quantity}
              onChange={(e) => setQuantity(+e.target.value)}
            />

            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <Button onClick={handleSubmit} className="w-full">
              {editing ? "Update" : "Create"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Harvests;
