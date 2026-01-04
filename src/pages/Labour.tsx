import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  User,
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRole } from "@/hooks/useRole";
import { labourApi, divisionApi } from "@/services/api";
import type { Labour, Division } from "@/types/api";

const LabourPage = () => {
  const [labour, setLabour] = useState<Labour[]>([]);
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editLabour, setEditLabour] = useState<Labour | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    nic: "",
    phone: "",
    address: "",
    divisionId: "",
  });

  const { toast } = useToast();
  const { isAdmin, canCreate, canEdit, canDelete } = useRole();

  // ================= FETCH DATA =================
  useEffect(() => {
    fetchLabour();
    fetchDivisions();
  }, []);

  const fetchLabour = async () => {
    try {
      setIsLoading(true);
      const res = await labourApi.getAll();
      setLabour(res.data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch labour records",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDivisions = async () => {
    try {
      const res = await divisionApi.getAll();
      setDivisions(res.data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch divisions",
        variant: "destructive",
      });
    }
  };

  // ================= DIALOG =================
  const openAddModal = () => {
    setEditLabour(null);
    setFormData({
      firstName: "",
      lastName: "",
      nic: "",
      phone: "",
      address: "",
      divisionId: "",
    });
    setIsDialogOpen(true);
  };

  const openEditModal = (worker: Labour) => {
    // safe divisionId check
    let divisionId = "";
    if (worker.divisionId !== null && worker.divisionId !== undefined) {
      if (typeof worker.divisionId === "object" && "_id" in worker.divisionId) {
        divisionId = (worker.divisionId as { _id: string })._id;
      } else if (typeof worker.divisionId === "string") {
        divisionId = worker.divisionId;
      }
    }

    setFormData({
      firstName: worker.firstName,
      lastName: worker.lastName,
      nic: worker.nic,
      phone: worker.phone,
      address: worker.address,
      divisionId,
    });
    setEditLabour(worker);
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async () => {
    if (!formData.divisionId) {
      toast({ title: "Division required", description: "Please select a division", variant: "destructive" });
      return;
    }

    try {
      if (editLabour) {
        await labourApi.update(editLabour._id, formData);
        toast({ title: "Worker updated", description: "Worker updated successfully" });
      } else {
        await labourApi.create(formData);
        toast({ title: "Worker added", description: "New worker added successfully" });
      }
      setIsDialogOpen(false);
      fetchLabour();
    } catch (error) {
      toast({ title: "Error", description: "Failed to save worker", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await labourApi.delete(id);
      toast({ title: "Worker deleted", description: "Worker deleted successfully" });
      fetchLabour();
    } catch {
      toast({ title: "Error", description: "Failed to delete worker", variant: "destructive" });
    }
  };

  const filteredLabour = labour.filter(
    (l) =>
      l.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.nic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Labour</h1>
          <p className="text-muted-foreground">Manage workforce</p>
        </div>
        {canCreate && <Button onClick={openAddModal}><Plus className="w-4 h-4 mr-2" />Add Worker</Button>}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input className="pl-10" placeholder="Search workers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {/* Table */}
      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>NIC</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Division</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLabour.map((worker, idx) => (
              <TableRow key={worker._id}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{worker.firstName} {worker.lastName}</TableCell>
                <TableCell>{worker.nic}</TableCell>
                <TableCell>{worker.phone}</TableCell>
                <TableCell>{worker.address}</TableCell>
                <TableCell>{(worker.divisionId as any)?.divisionName || "N/A"}</TableCell>
                <TableCell>
                  {isAdmin && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {canEdit && <DropdownMenuItem onClick={() => openEditModal(worker)}><Pencil className="w-4 h-4 mr-2"/>Edit</DropdownMenuItem>}
                        {canDelete && <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(worker._id)}><Trash2 className="w-4 h-4 mr-2"/>Delete</DropdownMenuItem>}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editLabour ? "Edit Worker" : "Add Worker"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input placeholder="First Name" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})}/>
            <Input placeholder="Last Name" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})}/>
            <Input placeholder="NIC" value={formData.nic} onChange={(e) => setFormData({...formData, nic: e.target.value})}/>
            <Input placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}/>
            <Input placeholder="Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})}/>

            {/* Division Dropdown */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1">Division</label>
              <select value={formData.divisionId} onChange={(e) => setFormData({...formData, divisionId: e.target.value})} className="border rounded-md p-2">
                <option value="">Select Division</option>
                {divisions.map(d => (
                  <option key={d._id} value={d._id}>{d.divisionName}</option>
                ))}
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleFormSubmit}>{editLabour ? "Update" : "Add"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LabourPage;
