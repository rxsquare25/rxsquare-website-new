"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField, inputBaseClass } from "@/components/FormField";
import { NeoButton } from "@/components/NeoButton";
import {
  demoSchema,
  submitForm,
  type DemoValues,
} from "@/src/lib/forms";
import { useToast } from "@/hooks/use-toast";

interface DemoModalContextValue {
  openDemoModal: (defaultInterest?: string) => void;
}

const DemoModalContext = createContext<DemoModalContextValue>({
  openDemoModal: () => {},
});

export function useDemoModal() {
  return useContext(DemoModalContext);
}

const INTEREST_OPTIONS = [
  "IC-38 / POSP Insurance Training",
  "Corporate Batch Training",
  "Custom Insurance Software / Portal",
  "Mock Test Series & Question Bank",
];

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DemoValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      interest: INTEREST_OPTIONS[0],
    },
  });

  const openDemoModal = useCallback(
    (defaultInterest?: string) => {
      setSubmitted(false);
      if (defaultInterest) {
        setValue("interest", defaultInterest);
      }
      setOpen(true);
    },
    [setValue],
  );

  const onSubmit = async (values: DemoValues) => {
    const result = await submitForm("demo", values);
    if (result.ok) {
      setSubmitted(true);
      toast({
        title: "Demo request received",
        description: "Our team will reach out within one business day to schedule your session.",
      });
    } else {
      toast({
        title: "Unable to submit",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
        reset();
      }, 200);
    }
  };

  return (
    <DemoModalContext.Provider value={{ openDemoModal }}>
      {children}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md rounded-2xl border-navy/10 bg-white p-6">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-bold text-navy">
              Book a Free Demo
            </DialogTitle>
            <DialogDescription className="text-navy/70">
              See a live training session, software walkthrough, or exam prep platform preview.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/15 text-teal">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-navy">
                Demo Scheduled Request Sent
              </h3>
              <p className="text-sm text-navy/70">
                Thank you. Our specialist will call or email you within one business day with available slots.
              </p>
              <NeoButton
                variant="gold"
                onClick={() => handleOpenChange(false)}
                className="w-full"
              >
                Done
              </NeoButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2" noValidate>
              <FormField
                label="Full Name"
                htmlFor="demo-name"
                required
                error={errors.name?.message}
              >
                <input
                  id="demo-name"
                  type="text"
                  placeholder="Priya Deshmukh"
                  className={inputBaseClass}
                  {...register("name")}
                />
              </FormField>

              <FormField
                label="Email Address"
                htmlFor="demo-email"
                required
                error={errors.email?.message}
              >
                <input
                  id="demo-email"
                  type="email"
                  placeholder="you@company.com"
                  className={inputBaseClass}
                  {...register("email")}
                />
              </FormField>

              <FormField
                label="Phone / WhatsApp"
                htmlFor="demo-phone"
                required
                error={errors.phone?.message}
              >
                <input
                  id="demo-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className={inputBaseClass}
                  {...register("phone")}
                />
              </FormField>

              <FormField
                label="What would you like to see?"
                htmlFor="demo-interest"
                required
                error={errors.interest?.message}
              >
                <select
                  id="demo-interest"
                  className={inputBaseClass}
                  {...register("interest")}
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FormField>

              <NeoButton
                type="submit"
                variant="gold"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  "Request Free Demo"
                )}
              </NeoButton>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </DemoModalContext.Provider>
  );
}
