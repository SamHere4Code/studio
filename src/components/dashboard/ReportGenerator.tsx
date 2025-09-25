"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { generateDevelopmentReport } from "@/ai/flows/generate-development-report";
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { statesAndUTs } from "@/lib/data";
import { ScrollArea } from "../ui/scroll-area";

const formSchema = z.object({
  stateUt: z.string().nonempty("Please select a State/UT."),
  timePeriod: z.enum(['weekly', 'monthly']),
  numPosts: z.coerce.number().min(1).max(50),
});

export function ReportGenerator() {
  const [report, setReport] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stateUt: "Maharashtra",
      timePeriod: "monthly",
      numPosts: 10,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setReport(null);
    try {
      const result = await generateDevelopmentReport({
        ...values,
        reportFormat: 'markdown',
      });
      setReport(result.report);
    } catch (error) {
      console.error("Failed to generate report:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate the development report.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Automated Reports</CardTitle>
        <CardDescription>
          Generate a summary of top development demands.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="stateUt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State/UT</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a State/UT" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <ScrollArea className="h-72">
                        {statesAndUTs.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </ScrollArea>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timePeriod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time Period</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="numPosts"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Posts</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <FileText className="mr-2 h-4 w-4" />
              )}
              Generate Report
            </Button>
          </CardFooter>
        </form>
      </Form>
      {report && (
        <CardContent>
          <CardTitle className="mb-2 text-lg">Generated Report</CardTitle>
          <ScrollArea className="h-72 w-full rounded-md border p-4 bg-muted/50">
            <pre className="whitespace-pre-wrap text-sm">{report}</pre>
          </ScrollArea>
        </CardContent>
      )}
    </Card>
  );
}
