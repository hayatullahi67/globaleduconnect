import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { studentDashboardData } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function InternshipsPage() {
  const { internships } = studentDashboardData;

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'Offer Received':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Internship Offers</CardTitle>
        <CardDescription>
          Your internship history and current opportunities.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {internships.length > 0 ? (
              internships.map((internship) => (
                <TableRow key={internship.id}>
                  <TableCell className="font-medium">
                    {internship.company}
                  </TableCell>
                  <TableCell>{internship.role}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        getStatusVariant(
                          internship.status
                        ) as "default" | "secondary" | "outline"
                      }
                    >
                      {internship.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No internship records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
