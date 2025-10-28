import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const TPOCompanyHistory = () => {
  const [companies, setCompanies] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([
      fetch("/api/companies").then(res => res.json()),
      fetch("/api/applications").then(res => res.json())
    ])
      .then(([companiesData, applicationsData]) => {
        setCompanies(Array.isArray(companiesData) ? companiesData : []);
        setApplications(Array.isArray(applicationsData) ? applicationsData : []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load company or application data");
        setLoading(false);
      });
  }, []);

  // Helper: count applications for a company
  const getApplicantsCount = (company) => {
    // Match by company name (or _id if you use that in applications)
    return applications.filter(app => app.companyName === company.name || app.companyName === company._id).length;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Company Recruitment History</h1>
        <p className="text-muted-foreground">Historical data of companies that recruited from our institution.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Placement Statistics</CardTitle>
          <CardDescription>Overview of company recruitment over the years</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center text-gray-500">Loading...</div>
          ) : error ? (
            <div className="text-center text-red-500">{error}</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Positions Offered</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Drive Date</TableHead>
                  <TableHead>Applicants</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companies.map(company => (
                  <TableRow key={company._id}>
                    <TableCell className="font-medium">{company.name}</TableCell>
                    <TableCell>{company.position || (company.positions && company.positions.join(", "))}</TableCell>
                    <TableCell>{company.package || company.packageRange}</TableCell>
                    <TableCell>{company.date}</TableCell>
                    <TableCell>{getApplicantsCount(company)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TPOCompanyHistory;
