// import { useState, useEffect } from "react";
// import { Plus, Search, MoreVertical, Pencil, Trash2, GitBranch, Eye, Loader2 } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { useToast } from "@/hooks/use-toast";
// import { useRole } from "@/hooks/useRole";
// import { divisionApi } from "@/services/api";
// import type { Division } from "@/types/api";

// const Divisions = () => {
//   const [divisions, setDivisions] = useState<Division[]>([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const { toast } = useToast();
//   const { isAdmin, canCreate, canEdit, canDelete } = useRole();

//   useEffect(() => {
//     fetchDivisions();
//   }, []);

//   const fetchDivisions = async () => {
//     try {
//       setIsLoading(true);
//       const response = await divisionApi.getAll();
//       setDivisions(response.data || []);
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch divisions",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       await divisionApi.delete(id);
//       toast({
//         title: "Division deleted",
//         description: "The division has been successfully deleted.",
//       });
//       fetchDivisions();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to delete division",
//         variant: "destructive",
//       });
//     }
//   };

//   const filteredDivisions = divisions.filter(
//     (division) =>
//       division.divisionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       division.supervisorName.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <Loader2 className="w-8 h-8 animate-spin text-primary" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between animate-fade-in">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Divisions</h1>
//           <p className="text-muted-foreground">Manage estate divisions</p>
//         </div>
//         {canCreate && (
//           <Button>
//             <Plus className="w-4 h-4 mr-2" />
//             Add Division
//           </Button>
//         )}
//       </div>

//       <div className="flex items-center gap-4 animate-slide-up">
//         <div className="relative flex-1 max-w-md">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//           <Input
//             placeholder="Search divisions..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//       </div>

//       <div className="bg-card rounded-xl border border-border overflow-hidden animate-slide-up">
//         <Table>
//           <TableHeader>
//             <TableRow className="table-header">
//               <TableHead className="w-12">#</TableHead>
//               <TableHead>Division Name</TableHead>
//               <TableHead>Supervisor</TableHead>
//               <TableHead>Created</TableHead>
//               <TableHead className="w-12"></TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {filteredDivisions.map((division, index) => (
//               <TableRow key={division._id} className="hover:bg-secondary/30 transition-colors">
//                 <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
//                 <TableCell>
//                   <div className="flex items-center gap-3">
//                     <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
//                       <GitBranch className="w-4 h-4 text-accent" />
//                     </div>
//                     <span className="font-medium text-foreground">{division.divisionName}</span>
//                   </div>
//                 </TableCell>
//                 <TableCell className="text-muted-foreground">{division.supervisorName}</TableCell>
//                 <TableCell className="text-muted-foreground text-sm">
//                   {new Date(division.createdAt).toLocaleDateString()}
//                 </TableCell>
//                 <TableCell>
//                   {isAdmin ? (
//                     <DropdownMenu>
//                       <DropdownMenuTrigger asChild>
//                         <Button variant="ghost" size="icon" className="h-8 w-8">
//                           <MoreVertical className="w-4 h-4" />
//                         </Button>
//                       </DropdownMenuTrigger>
//                       <DropdownMenuContent align="end">
//                         {canEdit && (
//                           <DropdownMenuItem className="gap-2">
//                             <Pencil className="w-4 h-4" />
//                             Edit
//                           </DropdownMenuItem>
//                         )}
//                         {canDelete && (
//                           <DropdownMenuItem 
//                             className="gap-2 text-destructive focus:text-destructive"
//                             onClick={() => handleDelete(division._id)}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                             Delete
//                           </DropdownMenuItem>
//                         )}
//                       </DropdownMenuContent>
//                     </DropdownMenu>
//                   ) : (
//                     <Button variant="ghost" size="icon" className="h-8 w-8">
//                       <Eye className="w-4 h-4 text-muted-foreground" />
//                     </Button>
//                   )}
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>

//         {filteredDivisions.length === 0 && (
//           <div className="text-center py-12">
//             <GitBranch className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
//             <p className="text-muted-foreground">No divisions found</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Divisions;

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  GitBranch,
  Eye,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useToast } from "@/hooks/use-toast";
import { useRole } from "@/hooks/useRole";
import { divisionApi, estateApi } from "@/services/api";
import type { Division, Estate } from "@/types/api";

const Divisions = () => {
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [estates, setEstates] = useState<Estate[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isEditMode, setIsEditMode] = useState(false);
  const [editingDivisionId, setEditingDivisionId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    divisionName: "",
    estateId: "",
    supervisorName: "",
  });

  const { toast } = useToast();
  const { isAdmin, canCreate, canEdit, canDelete } = useRole();

  /* ================= FETCH ================= */

  useEffect(() => {
    fetchDivisions();
    fetchEstates();
  }, []);

  const fetchDivisions = async () => {
    try {
      setIsLoading(true);
      const res = await divisionApi.getAll();
      setDivisions(res.data || []);
    } catch {
      toast({
        title: "Error",
        description: "Failed to fetch divisions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEstates = async () => {
    try {
      const res = await estateApi.getAll();
      setEstates(res.data || []);
    } catch {
      toast({
        title: "Error",
        description: "Failed to load estates",
        variant: "destructive",
      });
    }
  };

  /* ================= SEARCH ================= */

  const filteredDivisions = divisions.filter(
    (d) =>
      d.divisionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.supervisorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ================= CREATE / UPDATE ================= */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isEditMode && editingDivisionId) {
        await divisionApi.update(editingDivisionId, formData);
        toast({
          title: "Division updated",
          description: "Division updated successfully",
        });
      } else {
        await divisionApi.create(formData);
        toast({
          title: "Division created",
          description: "New division added successfully",
        });
      }

      resetForm();
      fetchDivisions();
    } catch {
      toast({
        title: "Error",
        description: "Operation failed",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================= EDIT ================= */

  const handleEditClick = (division: Division) => {
    setIsEditMode(true);
    setEditingDivisionId(division._id);
    setFormData({
      divisionName: division.divisionName,
      estateId: division.estateId,
      supervisorName: division.supervisorName,
    });
    setIsDialogOpen(true);
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id: string) => {
    try {
      await divisionApi.delete(id);
      toast({
        title: "Division deleted",
        description: "Division removed successfully",
      });
      fetchDivisions();
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete division",
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setIsDialogOpen(false);
    setIsEditMode(false);
    setEditingDivisionId(null);
    setFormData({
      divisionName: "",
      estateId: "",
      supervisorName: "",
    });
  };

  /* ================= LOADING ================= */

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Divisions</h1>
          <p className="text-muted-foreground">Manage estate divisions</p>
        </div>

        {canCreate && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setIsEditMode(false);
                  resetForm();
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Division
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {isEditMode ? "Edit Division" : "Add Division"}
                </DialogTitle>
                <DialogDescription>
                  {isEditMode
                    ? "Update division details"
                    : "Create a new division"}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit}>
                <div className="space-y-4 py-4">
                  <div>
                    <Label>Division Name</Label>
                    <Input
                      value={formData.divisionName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          divisionName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  {/* 🔥 ESTATE COMBOBOX */}
                  <div>
                    <Label>Estate</Label>
                    <Select
                      value={formData.estateId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, estateId: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select estate" />
                      </SelectTrigger>
                      <SelectContent>
                        {estates.map((estate) => (
                          <SelectItem key={estate._id} value={estate._id}>
                            {estate.estateName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Supervisor Name</Label>
                    <Input
                      value={formData.supervisorName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          supervisorName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                      ? isEditMode
                        ? "Updating..."
                        : "Creating..."
                      : isEditMode
                      ? "Update Division"
                      : "Create Division"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* SEARCH */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-10"
          placeholder="Search divisions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Division</TableHead>
              <TableHead>Supervisor</TableHead>
              <TableHead>Created</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredDivisions.map((division, index) => (
              <TableRow key={division._id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-accent" />
                  {division.divisionName}
                </TableCell>
                <TableCell>{division.supervisorName}</TableCell>
                <TableCell>
                  {new Date(division.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {isAdmin ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {canEdit && (
                          <DropdownMenuItem
                            onClick={() => handleEditClick(division)}
                          >
                            <Pencil className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        )}
                        {canDelete && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(division._id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Eye className="w-4 h-4 text-muted-foreground" />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredDivisions.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            No divisions found
          </div>
        )}
      </div>
    </div>
  );
};

export default Divisions;
