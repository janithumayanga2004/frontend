import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  Wrench,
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
import { equipmentApi, categoryApi } from "@/services/api";
import type { AgriculturalImplement, Category } from "@/types/api";

const Equipment = () => {
  const [equipment, setEquipment] = useState<AgriculturalImplement[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AgriculturalImplement | null>(null);

  const [itemName, setItemName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [quantity, setQuantity] = useState<number>(0);
  const [condition, setCondition] = useState("");
  const [purchasedDate, setPurchasedDate] = useState("");

  const { toast } = useToast();
  const { canCreate, canEdit, canDelete } = useRole();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [eqRes, catRes] = await Promise.all([
        equipmentApi.getAll(),
        categoryApi.getAll(),
      ]);
      setEquipment(eqRes.data);
      setCategories(catRes.data);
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
    if (!itemName || !categoryId || !condition || !purchasedDate) {
      toast({
        title: "Validation error",
        description: "All fields required",
        variant: "destructive",
      });
      return;
    }

    const payload = {
      itemName,
      categoryId,
      quantity,
      condition,
      purchasedDate,
    };

    try {
      if (editing) {
        await equipmentApi.update(editing._id, payload);
        toast({ title: "Equipment updated" });
      } else {
        await equipmentApi.create(payload);
        toast({ title: "Equipment added" });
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
    setItemName("");
    setCategoryId("");
    setQuantity(0);
    setCondition("");
    setPurchasedDate("");
    setEditing(null);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id: string) => {
    try {
      await equipmentApi.delete(id);
      toast({ title: "Equipment deleted" });
      fetchAll();
    } catch {
      toast({
        title: "Error",
        description: "Delete failed",
        variant: "destructive",
      });
    }
  };

  const filteredEquipment = equipment.filter((e) =>
    e.itemName.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold">Equipment</h1>
          <p className="text-muted-foreground">
            Manage agricultural implements
          </p>
        </div>

        {canCreate && (
          <Button onClick={() => setOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Equipment
          </Button>
        )}
      </div>

      {/* SEARCH */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Search equipment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Condition</TableHead>
            <TableHead>Date</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredEquipment.map((item, i) => (
            <TableRow key={item._id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-warning" />
                {item.itemName}
              </TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{item.condition}</TableCell>
              <TableCell>
                {new Date(item.purchasedDate).toLocaleDateString()}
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
                          setEditing(item);
                          setItemName(item.itemName);
                          setCategoryId(item.categoryId);
                          setQuantity(item.quantity);
                          setCondition(item.condition);
                          setPurchasedDate(
                            item.purchasedDate.split("T")[0]
                          );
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
                        onClick={() => handleDelete(item._id)}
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
              {editing ? "Update Equipment" : "Add Equipment"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <Input
              placeholder="Item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
            />

            <select
              className="w-full border rounded-md p-2"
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
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(+e.target.value)}
            />

            <Input
              placeholder="Condition (Good / Fair / Excellent)"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
            />

            <Input
              type="date"
              value={purchasedDate}
              onChange={(e) => setPurchasedDate(e.target.value)}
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

export default Equipment;
