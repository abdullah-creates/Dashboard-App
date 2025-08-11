import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "../Firebase";
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { db } from "../Firebase";
import { toast } from "sonner";

function AddStudent() {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      deadline: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      description: Yup.string().required("Description is required"),
      deadline: Yup.string().required("Deadline is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        // ✅ Add new student (no uniqueness check required)
        const docRef = await addDoc(collection(db, "add-student"), {
          ...values,
          attendance: [],
          timestamp: serverTimestamp(),
        });

        if (docRef) {
          formik.resetForm();
          toast("Student record has been added!");
        }
      } catch (error) {
        toast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Add Tasks</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Tasks</DialogTitle>
          <DialogDescription>
            Please insert tasks details below
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              placeholder="Enter Tasks Name"
            />
            {formik.touched.name && formik.errors.name && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.name}
              </span>
            )}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              placeholder="Enter Description"
            />
            {formik.touched.description && formik.errors.description && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.description}
              </span>
            )}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="deadline">Deadline</Label>
            <Input
              id="deadline"
              name="deadline"
              type="date"
              value={formik.values.deadline}
              onChange={formik.handleChange}
            />
            {formik.touched.deadline && formik.errors.deadline && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.deadline}
              </span>
            )}
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => formik.resetForm()}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddStudent;
