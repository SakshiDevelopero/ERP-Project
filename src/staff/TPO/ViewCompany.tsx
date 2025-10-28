import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/BasicUI";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin, Briefcase, GraduationCap, Clock, Users } from "lucide-react";

const StaffViewCompany = () => {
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

  const getApplicantsCount = (company) => {
    return applications.filter(app => app.companyName === company.name || app.companyName === company._id).length;
  };

  // Helper to get status based on drive date
  const getDriveStatus = (dateString: string) => {
    if (!dateString) return 'upcoming';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const driveDate = new Date(dateString);
    driveDate.setHours(0, 0, 0, 0);
    if (driveDate > today) return 'upcoming';
    if (driveDate.getTime() === today.getTime()) return 'ongoing';
    if (driveDate < today) return 'completed';
    return 'upcoming';
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">ALL COMPANIES AND DRIVES</h1>
        </div>
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {companies.map(company => {
              const driveStatus = getDriveStatus(company.date);
              return (
                <Card 
                  key={company._id} 
                  className="group shadow-lg rounded-xl border border-gray-200 bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <CardHeader className="pb-3 border-b bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-blue-600" />
                          <CardTitle className="text-lg font-bold text-gray-900">{company.name}</CardTitle>
                        </div>
                        <CardDescription className="text-sm text-gray-600">{company.position}</CardDescription>
                      </div>
                      <Badge
                        className={`px-2 py-0.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                          driveStatus === "upcoming"
                            ? "bg-blue-100 text-blue-800 hover:bg-blue-200"
                            : driveStatus === "ongoing"
                            ? "bg-green-100 text-green-800 hover:bg-green-200"
                            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                        }`}
                      >
                        {driveStatus.charAt(0).toUpperCase() + driveStatus.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 py-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-medium">Package:</span>
                        <span className="text-sm text-gray-900">{company.package || <span className="text-gray-400">Not specified</span>}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-medium">Location:</span>
                        <span className="text-sm text-gray-900">{company.locationDetails || <span className="text-gray-400">Not specified</span>}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-medium">Job Type:</span>
                        <span className="text-sm text-gray-900">{company.jobType || <span className="text-gray-400">Not specified</span>}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700">
                        <Clock className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-medium">Deadline:</span>
                        <span className="text-sm text-gray-900">{company.applicationDeadline || <span className="text-gray-400">Not specified</span>}</span>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2.5">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-semibold text-gray-900">Eligibility</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-xs">
                        <div className="flex items-center gap-1">
                          <span className="text-gray-600">CGPA:</span>
                          <span className="font-medium text-gray-900">{company.eligibility?.cgpa}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-gray-600">Backlogs:</span>
                          <span className="font-medium text-gray-900">{company.eligibility?.backlogs}</span>
                        </div>
                        <div className="col-span-2 flex items-center gap-1">
                          <span className="text-gray-600">Branches:</span>
                          <span className="font-medium text-gray-900">{company.eligibility?.branches?.join(", ")}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">Drive Date:</span>
                        <span className="text-sm text-gray-700">{company.date || <span className="text-gray-400">Not specified</span>}</span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-blue-600" />
                          <span className="text-sm font-medium text-gray-900">Drive Rounds:</span>
                        </div>
                        {company.rounds && company.rounds.length > 0 ? (
                          <div className="space-y-1.5 pl-5">
                            {company.rounds.map(round => (
                              <div key={round.id} className="bg-gray-50 rounded-lg p-2">
                                <div className="flex items-center justify-between mb-0.5">
                                  <span className="text-sm font-medium text-gray-900">{round.name}</span>
                                  <Badge
                                    className={`px-1.5 py-0.5 text-xs font-medium rounded-full ${
                                      round.status === "completed"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-yellow-100 text-yellow-800"
                                    }`}
                                  >
                                    {round.status}
                                  </Badge>
                                </div>
                                <div className="text-xs text-gray-600">
                                  {round.date} {round.time} at {round.venue}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-xs text-gray-400 ml-5">No rounds scheduled.</div>
                        )}
                      </div>
                    </div>
                    <div className="pt-2">
                      <span className="text-sm font-medium text-gray-900">Applicants:</span>
                      <span className="ml-2 text-lg font-bold text-blue-700">{getApplicantsCount(company)}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffViewCompany;
