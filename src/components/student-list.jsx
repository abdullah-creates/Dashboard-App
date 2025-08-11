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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "../Firebase";
import { useEffect, useState } from "react";
import { Trash, Pencil, CheckCircle } from "lucide-react";
import { toast } from "sonner";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [formValues, setFormValues] = useState({
    name: "",
    description: "",
    deadline: "",
  });

  useEffect(() => {
    const collectionRef = collection(db, "add-student");
    const q = query(collectionRef);
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ ...doc.data(), id: doc.id });
      });
      setStudents(data);
    });

    return () => unsubscribe();
  }, []);

  const deleteStudent = async (id) => {
    try {
      const documentRef = doc(db, "add-student", id);
      await deleteDoc(documentRef);
      toast("Record has been deleted");
    } catch (error) {
      toast(error?.message);
    }
  };

  const toggleStatus = async (student) => {
    try {
      const documentRef = doc(db, "add-student", student.id);
      const newStatus = student.status === "Completed" ? "Pending" : "Completed";
      await updateDoc(documentRef, { status: newStatus });
      toast(`Status changed to ${newStatus}`);
    } catch (error) {
      toast(error?.message);
    }
  };

  const editStudent = (student) => {
    setCurrentStudent(student);
    setFormValues({
      name: student.name,
      description: student.description,
      deadline: student.deadline,
    });
    setOpen(true);
  };

  const handleInputChange = (e) => {
    setFormValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const updateStudent = async () => {
    if (!currentStudent) return;
    try {
      const documentRef = doc(db, "add-student", currentStudent.id);
      await updateDoc(documentRef, {
        ...formValues,
      });
      toast("Record has been updated");
      setOpen(false);
      setCurrentStudent(null);
    } catch (error) {
      toast(error?.message);
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead>Actions</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{student.name}</TableCell>
              <TableCell>{student.description}</TableCell>
              <TableCell>
                {student.deadline
                  ? new Date(student.deadline).toLocaleDateString()
                  : "—"}
              </TableCell>
              <TableCell className="flex items-center gap-3">
                <Pencil
                  size={16}
                  className="cursor-pointer text-blue-600"
                  onClick={() => editStudent(student)}
                  title="Edit"
                />
                <Trash
                  size={16}
                  onClick={() => deleteStudent(student.id)}
                  className="cursor-pointer text-red-500"
                  title="Delete"
                />
              </TableCell>
              <TableCell>
                <CheckCircle
                  size={18}
                  className={`cursor-pointer ${
                    student.status === "Completed"
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                  onClick={() => toggleStatus(student)}
                  title="Mark as completed"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>
              Update the details of this student record.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                name="description"
                value={formValues.description}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                name="deadline"
                value={formValues.deadline}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={updateStudent}>Update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default StudentList;
