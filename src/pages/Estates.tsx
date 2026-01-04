// import { useState, useEffect } from "react";
// import { Plus, Search, MoreVertical, Pencil, Trash2, MapPin, Eye, Loader2 } from "lucide-react";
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
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import { useToast } from "@/hooks/use-toast";
// import { useRole } from "@/hooks/useRole";
// import { estateApi } from "@/services/api";
// import type { Estate } from "@/types/api";

// const Estates = () => {
//   const [estates, setEstates] = useState<Estate[]>([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isLoading, setIsLoading] = useState(true);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formData, setFormData] = useState({
//     estateName: "",
//     location: "",
//     size: "",
//   });
//   const { toast } = useToast();
//   const { isAdmin, canCreate, canEdit, canDelete } = useRole();

//   useEffect(() => {
//     fetchEstates();
//   }, []);

//   const fetchEstates = async () => {
//     try {
//       setIsLoading(true);
//       const response = await estateApi.getAll();
//       setEstates(response.data || []);
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch estates",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const filteredEstates = estates.filter(
//     (estate) =>
//       estate.estateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       estate.location.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     try {
//       await estateApi.create({
//         estateName: formData.estateName,
//         location: formData.location,
//         size: parseInt(formData.size),
//       });
      
//       setIsDialogOpen(false);
//       setFormData({ estateName: "", location: "", size: "" });
//       toast({
//         title: "Estate created",
//         description: `${formData.estateName} has been successfully created.`,
//       });
//       fetchEstates();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to create estate",
//         variant: "destructive",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       await estateApi.delete(id);
//       toast({
//         title: "Estate deleted",
//         description: "The estate has been successfully deleted.",
//       });
//       fetchEstates();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to delete estate",
//         variant: "destructive",
//       });
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <Loader2 className="w-8 h-8 animate-spin text-primary" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between animate-fade-in">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Estates</h1>
//           <p className="text-muted-foreground">Manage your agricultural estates</p>
//         </div>
//         {canCreate && (
//           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//             <DialogTrigger asChild>
//               <Button>
//                 <Plus className="w-4 h-4 mr-2" />
//                 Add Estate
//               </Button>
//             </DialogTrigger>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add New Estate</DialogTitle>
//               <DialogDescription>
//                 Create a new estate to manage. Fill in the details below.
//               </DialogDescription>
//             </DialogHeader>
//             <form onSubmit={handleSubmit}>
//               <div className="space-y-4 py-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="estateName">Estate Name</Label>
//                   <Input
//                     id="estateName"
//                     placeholder="e.g. Green Valley Estate"
//                     value={formData.estateName}
//                     onChange={(e) =>
//                       setFormData({ ...formData, estateName: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="location">Location</Label>
//                   <Input
//                     id="location"
//                     placeholder="e.g. Galle"
//                     value={formData.location}
//                     onChange={(e) =>
//                       setFormData({ ...formData, location: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="size">Size (acres)</Label>
//                   <Input
//                     id="size"
//                     type="number"
//                     placeholder="e.g. 500"
//                     value={formData.size}
//                     onChange={(e) =>
//                       setFormData({ ...formData, size: e.target.value })
//                     }
//                     required
//                   />
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button type="submit" disabled={isSubmitting}>
//                   {isSubmitting ? "Creating..." : "Create Estate"}
//                 </Button>
//               </DialogFooter>
//             </form>
//             </DialogContent>
//           </Dialog>
//         )}
//       </div>

//       {/* Search and Filters */}
//       <div className="flex items-center gap-4 animate-slide-up">
//         <div className="relative flex-1 max-w-md">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//           <Input
//             placeholder="Search estates..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-10"
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-card rounded-xl border border-border overflow-hidden animate-slide-up">
//         <Table>
//           <TableHeader>
//             <TableRow className="table-header">
//               <TableHead className="w-12">#</TableHead>
//               <TableHead>Estate Name</TableHead>
//               <TableHead>Location</TableHead>
//               <TableHead>Size (acres)</TableHead>
//               <TableHead>Created</TableHead>
//               <TableHead className="w-12"></TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {filteredEstates.map((estate, index) => (
//               <TableRow key={estate._id} className="hover:bg-secondary/30 transition-colors">
//                 <TableCell className="font-medium text-muted-foreground">
//                   {index + 1}
//                 </TableCell>
//                 <TableCell>
//                   <div className="flex items-center gap-3">
//                     <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
//                       <MapPin className="w-4 h-4 text-primary" />
//                     </div>
//                     <span className="font-medium text-foreground">{estate.estateName}</span>
//                   </div>
//                 </TableCell>
//                 <TableCell className="text-muted-foreground">{estate.location}</TableCell>
//                 <TableCell>
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
//                     {estate.size} acres
//                   </span>
//                 </TableCell>
//                 <TableCell className="text-muted-foreground text-sm">
//                   {new Date(estate.createdAt).toLocaleDateString()}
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
//                             onClick={() => handleDelete(estate._id)}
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

//         {filteredEstates.length === 0 && (
//           <div className="text-center py-12">
//             <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
//             <p className="text-muted-foreground">No estates found</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Estates;

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  MapPin,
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
import { useToast } from "@/hooks/use-toast";
import { useRole } from "@/hooks/useRole";
import { estateApi } from "@/services/api";
import type { Estate } from "@/types/api";

const Estates = () => {
  const [estates, setEstates] = useState<Estate[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 🔹 EDIT STATES
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEstateId, setEditingEstateId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    estateName: "",
    location: "",
    size: "",
  });

  const { toast } = useToast();
  const { isAdmin, canCreate, canEdit, canDelete } = useRole();

  useEffect(() => {
    fetchEstates();
  }, []);

  const fetchEstates = async () => {
    try {
      setIsLoading(true);
      const res = await estateApi.getAll();
      setEstates(res.data || []);
    } catch {
      toast({
        title: "Error",
        description: "Failed to fetch estates",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredEstates = estates.filter(
    (e) =>
      e.estateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🔹 CREATE + UPDATE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (isEditMode && editingEstateId) {
        // UPDATE
        await estateApi.update(editingEstateId, {
          estateName: formData.estateName,
          location: formData.location,
          size: Number(formData.size),
        });

        toast({
          title: "Estate updated",
          description: "Estate updated successfully",
        });
      } else {
        // CREATE
        await estateApi.create({
          estateName: formData.estateName,
          location: formData.location,
          size: Number(formData.size),
        });

        toast({
          title: "Estate created",
          description: "New estate added successfully",
        });
      }

      resetForm();
      fetchEstates();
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

  // 🔹 EDIT CLICK
  const handleEditClick = (estate: Estate) => {
    setIsEditMode(true);
    setEditingEstateId(estate._id);
    setFormData({
      estateName: estate.estateName,
      location: estate.location,
      size: estate.size.toString(),
    });
    setIsDialogOpen(true);
  };

  // 🔹 DELETE
  const handleDelete = async (id: string) => {
    try {
      await estateApi.delete(id);
      toast({
        title: "Estate deleted",
        description: "Estate removed successfully",
      });
      fetchEstates();
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete estate",
        variant: "destructive",
      });
    }
  };

  const resetForm = () => {
    setIsDialogOpen(false);
    setIsEditMode(false);
    setEditingEstateId(null);
    setFormData({ estateName: "", location: "", size: "" });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Estates</h1>
          <p className="text-muted-foreground">
            Manage your agricultural estates
          </p>
        </div>

        {canCreate && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setIsEditMode(false);
                  setFormData({ estateName: "", location: "", size: "" });
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Estate
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {isEditMode ? "Edit Estate" : "Add Estate"}
                </DialogTitle>
                <DialogDescription>
                  {isEditMode
                    ? "Update estate details"
                    : "Create a new estate"}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit}>
                <div className="space-y-4 py-4">
                  <div>
                    <Label>Estate Name</Label>
                    <Input
                      value={formData.estateName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          estateName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label>Location</Label>
                    <Input
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          location: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label>Size (acres)</Label>
                    <Input
                      type="number"
                      value={formData.size}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          size: e.target.value,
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
                      ? "Update Estate"
                      : "Create Estate"}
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
          placeholder="Search estates..."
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
              <TableHead>Name</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Created</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredEstates.map((estate, index) => (
              <TableRow key={estate._id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {estate.estateName}
                </TableCell>
                <TableCell>{estate.location}</TableCell>
                <TableCell>{estate.size} acres</TableCell>
                <TableCell>
                  {new Date(estate.createdAt).toLocaleDateString()}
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
                            onClick={() => handleEditClick(estate)}
                          >
                            <Pencil className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        )}
                        {canDelete && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(estate._id)}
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
      </div>
    </div>
  );
};

export default Estates;
