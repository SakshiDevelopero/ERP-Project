import { useState, useEffect } from "react";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/BasicUI";
import { Label } from "@/components/ui/BasicUI";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Star, ThumbsUp, ThumbsDown, Meh, Smile, Frown, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

interface FormData {
  course: string;
  faculty: string;
  ratings: {
    [key: string]: {
      [key: string]: string;
    };
  }; 
  strengths: string;
  improvements: string;
  additionalComments: string;
  facilityType: string;
  facilityRatings: {
    [key: string]: string;
  };
  facilityLikes: string;
  facilityImprovements: string;
  facilityComments: string;
}

const initialFormData: FormData = {
  course: "",
  faculty: "",
  ratings: {},
  strengths: "",
  improvements: "",
  additionalComments: "",
  facilityType: "",
  facilityRatings: {},
  facilityLikes: "",
  facilityImprovements: "",
  facilityComments: "",
};

const feedbackCategories = [
  {
    category: "Teaching Quality",
    questions: [
      "The instructor was well prepared for each class",
      "The instructor explained concepts clearly",
      "The instructor encouraged classroom participation",
      "The instructor was available for consultation outside class hours",
      "The instructor provided timely feedback on assignments and exams"
    ]
  },
  {
    category: "Course Content",
    questions: [
      "The course objectives were clearly defined",
      "The course materials were well organized",
      "The course workload was appropriate",
      "The course assignments helped in understanding the concepts",
      "The assessment methods were fair and appropriate"
    ]
  },
  {
    category: "Infrastructure",
    questions: [
      "The classrooms were well equipped for teaching",
      "The laboratory facilities were adequate",
      "The library resources were sufficient",
      "The IT infrastructure was reliable",
      "The campus facilities were well maintained"
    ]
  }
];

const RatingOption = ({ value, label, icon: Icon, isSelected }: { value: string; label: string; icon: any; isSelected: boolean }) => (
  <div className={`flex flex-col items-center p-2 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
    isSelected 
      ? 'border-[#800000] bg-[#800000]/10 text-[#800000] shadow-md' 
      : 'border-black/10 bg-white text-black hover:border-[#800000] hover:bg-[#800000]/5'
  }`}>
    <Icon className={`w-4 h-4 mb-1 transition-colors duration-300 ${isSelected ? 'text-[#800000]' : 'text-[#800000]/80 group-hover:text-[#800000]'}`} />
    <span className="text-xs font-medium">{label}</span>
  </div>
);

const StudentFeedbackForm = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [activeTab, setActiveTab] = useState("course");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [subjectList, setSubjectList] = useState<any[]>([]);

  useEffect(() => {
    // Fetch faculties
    fetch('http://localhost:5000/api/faculties')
      .then(res => res.json())
      .then(data => {
        if (data.success) setFacultyList(data.faculties);
      });

    // Fetch subjects
    fetch('http://localhost:5000/api/admin/master/subjects')
      .then(res => res.json())
      .then(data => {
        if (data.success) setSubjectList(data.subjects);
      });
  }, []);

  const handleRatingChange = (category: string, question: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      ratings: {
        ...prev.ratings,
        [category]: {
          ...prev.ratings[category],
          [question]: value
        }
      }
    }));
  };

  const handleFacilityRatingChange = (id: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      facilityRatings: {
        ...prev.facilityRatings,
        [id]: value
      }
    }));
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (activeTab === "course") {
      if (!formData.course || !formData.faculty) {
        toast({
          title: "Validation Error",
          description: "Please select both course and faculty",
          variant: "destructive",
        });
        return false;
      }
      
      // Check if all questions are answered
      for (const category of feedbackCategories) {
        for (const question of category.questions) {
          if (!formData.ratings[category.category]?.[question]) {
            toast({
              title: "Validation Error",
              description: `Please answer all questions in ${category.category}`,
              variant: "destructive",
            });
            return false;
          }
        }
      }
    } else {
      if (!formData.facilityType) {
        toast({
          title: "Validation Error",
          description: "Please select a facility",
          variant: "destructive",
        });
        return false;
      }
      
      // Check if all facility ratings are answered
      const facilityQuestions = ["f1", "f2", "f3"];
      for (const id of facilityQuestions) {
        if (!formData.facilityRatings[id]) {
          toast({
            title: "Validation Error",
            description: "Please rate all aspects of the facility",
            variant: "destructive",
          });
          return false;
        }
      }
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: activeTab,
          ...formData
        }),
      });

      const data = await response.json();
      if (data.success) {
        toast({
          title: "Success",
          description: "Your feedback has been submitted successfully",
        });
        setFormData(initialFormData);
      } else {
        throw new Error(data.message || "Failed to submit feedback");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
      console.error('Feedback submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-[#800000]">Feedback Form</h1>
        <p className="text-gray-600 mt-2">Share your feedback to help us improve our services.</p>
      </motion.div>
      
      <Tabs defaultValue="course" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100 p-1 rounded-lg shadow-sm">
          <TabsTrigger 
            value="course" 
            className="data-[state=active]:bg-[#800000] data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
          >
            Course Feedback
          </TabsTrigger>
          <TabsTrigger 
            value="facilities" 
            className="data-[state=active]:bg-[#800000] data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
          >
            Facilities Feedback
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="course">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 bg-white">
              <CardHeader className="bg-white rounded-t-lg border-b border-gray-100">
                <CardTitle className="text-2xl text-[#800000]">Course and Faculty Feedback</CardTitle>
                <CardDescription className="text-base text-gray-500">Please provide your honest feedback for the current semester</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="course" className="text-base text-[#800000]">Select Subject</Label>
                    <Select value={formData.course} onValueChange={(value) => handleInputChange("course", value)}>
                      <SelectTrigger id="course" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                        <SelectValue placeholder="Select Subject" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-2 border-[#800000]/10">
                        {subjectList.map(subject => (
                          <SelectItem value={subject._id} key={subject._id}>
                            {subject.fullName || subject.printName || subject.shortName || subject.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="faculty" className="text-base text-[#800000]">Select Faculty</Label>
                    <Select value={formData.faculty} onValueChange={(value) => handleInputChange("faculty", value)}>
                      <SelectTrigger id="faculty" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                        <SelectValue placeholder="Select faculty" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-2 border-[#800000]/10">
                        {facultyList.map(faculty => (
                          <SelectItem value={faculty._id} key={faculty._id}>
                            {faculty.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {feedbackCategories.map((category, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="space-y-4 mt-6 p-4 bg-white rounded-lg border border-gray-100"
                  >
                    <h3 className={`font-semibold text-lg ${
                      category.category === "Teaching Quality" || 
                      category.category === "Course Content" || 
                      category.category === "Infrastructure" 
                        ? 'text-black' 
                        : 'text-[#800000]'
                    }`}>
                      {category.category}
                    </h3>
                    
                    {category.questions.map((question, qIdx) => (
                      <div key={qIdx} className="space-y-3">
                        <Label className={`text-base ${
                          category.category === "Teaching Quality" || 
                          category.category === "Course Content" || 
                          category.category === "Infrastructure" 
                            ? 'text-black' 
                            : 'text-[#800000]'
                        }`}>
                          {question}
                        </Label>
                        <RadioGroup 
                          value={formData.ratings[category.category]?.[question] || ""} 
                          onValueChange={(value) => handleRatingChange(category.category, question, value)}
                          className="grid grid-cols-5 gap-2"
                        >
                          <RadioGroupItem value="1" id={`q${idx}-${qIdx}-1`} className="peer sr-only" />
                          <Label htmlFor={`q${idx}-${qIdx}-1`} className="cursor-pointer">
                            <RatingOption
                              value="1"
                              label="Poor"
                              icon={Frown}
                              isSelected={formData.ratings[category.category]?.[question] === "1"}
                            />
                          </Label>
                          
                          <RadioGroupItem value="2" id={`q${idx}-${qIdx}-2`} className="peer sr-only" />
                          <Label htmlFor={`q${idx}-${qIdx}-2`} className="cursor-pointer">
                            <RatingOption
                              value="2"
                              label="Fair"
                              icon={Meh}
                              isSelected={formData.ratings[category.category]?.[question] === "2"}
                            />
                          </Label>
                          
                          <RadioGroupItem value="3" id={`q${idx}-${qIdx}-3`} className="peer sr-only" />
                          <Label htmlFor={`q${idx}-${qIdx}-3`} className="cursor-pointer">
                            <RatingOption
                              value="3"
                              label="Good"
                              icon={Smile}
                              isSelected={formData.ratings[category.category]?.[question] === "3"}
                            />
                          </Label>
                          
                          <RadioGroupItem value="4" id={`q${idx}-${qIdx}-4`} className="peer sr-only" />
                          <Label htmlFor={`q${idx}-${qIdx}-4`} className="cursor-pointer">
                            <RatingOption
                              value="4"
                              label="Very Good"
                              icon={ThumbsUp}
                              isSelected={formData.ratings[category.category]?.[question] === "4"}
                            />
                          </Label>
                          
                          <RadioGroupItem value="5" id={`q${idx}-${qIdx}-5`} className="peer sr-only" />
                          <Label htmlFor={`q${idx}-${qIdx}-5`} className="cursor-pointer">
                            <RatingOption
                              value="5"
                              label="Excellent"
                              icon={Star}
                              isSelected={formData.ratings[category.category]?.[question] === "5"}
                            />
                          </Label>
                        </RadioGroup>
                      </div>
                    ))}
                  </motion.div>
                ))}
                
                <div className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="strengths" className="text-base text-[#800000]">What were the strengths of this course?</Label>
                    <Textarea
                      id="strengths"
                      value={formData.strengths}
                      onChange={(e) => handleInputChange("strengths", e.target.value)}
                      rows={3}
                      placeholder="Please share what you liked about this course"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="improvements" className="text-base text-[#800000]">What aspects of this course could be improved?</Label>
                    <Textarea
                      id="improvements"
                      value={formData.improvements}
                      onChange={(e) => handleInputChange("improvements", e.target.value)}
                      rows={3}
                      placeholder="Please suggest areas for improvement"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="additionalComments" className="text-base text-[#800000]">Additional Comments</Label>
                    <Textarea
                      id="additionalComments"
                      value={formData.additionalComments}
                      onChange={(e) => handleInputChange("additionalComments", e.target.value)}
                      rows={3}
                      placeholder="Any other feedback you would like to share"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-gray-50 p-6 rounded-b-lg border-t border-gray-100">
                <Button 
                  className="w-full h-12 text-lg bg-[#800000] hover:bg-[#800000]/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Feedback"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
        
        <TabsContent value="facilities">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 bg-white">
              <CardHeader className="bg-white rounded-t-lg border-b border-gray-100">
                <CardTitle className="text-2xl text-[#800000]">Facilities Feedback</CardTitle>
                <CardDescription className="text-base text-gray-500">Help us improve our campus facilities and services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="space-y-2">
                  <Label htmlFor="facilityType" className="text-base text-[#800000]">Select Facility</Label>
                  <Select value={formData.facilityType} onValueChange={(value) => handleInputChange("facilityType", value)}>
                    <SelectTrigger id="facilityType" className="h-12 border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300">
                      <SelectValue placeholder="Select facility" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-2 border-[#800000]/10">
                      <SelectItem value="library">Library</SelectItem>
                      <SelectItem value="labs">Computer Labs</SelectItem>
                      <SelectItem value="canteen">Canteen</SelectItem>
                      <SelectItem value="sports">Sports Facilities</SelectItem>
                      <SelectItem value="hostel">Hostel</SelectItem>
                      <SelectItem value="transport">Transport</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-6 mt-4">
                  {[
                    { label: "Rate the cleanliness and maintenance", id: "f1" },
                    { label: "Rate the availability and accessibility", id: "f2" },
                    { label: "Rate the staff assistance and support", id: "f3" }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-100"
                    >
                      <Label className="text-base text-[#800000]">{item.label}</Label>
                      <RadioGroup 
                        value={formData.facilityRatings[item.id] || ""} 
                        onValueChange={(value) => handleFacilityRatingChange(item.id, value)}
                        className="grid grid-cols-5 gap-2"
                      >
                        <RadioGroupItem value="1" id={`${item.id}-1`} className="peer sr-only" />
                        <Label htmlFor={`${item.id}-1`} className="cursor-pointer">
                          <RatingOption
                            value="1"
                            label="Poor"
                            icon={Frown}
                            isSelected={formData.facilityRatings[item.id] === "1"}
                          />
                        </Label>
                        
                        <RadioGroupItem value="2" id={`${item.id}-2`} className="peer sr-only" />
                        <Label htmlFor={`${item.id}-2`} className="cursor-pointer">
                          <RatingOption
                            value="2"
                            label="Fair"
                            icon={Meh}
                            isSelected={formData.facilityRatings[item.id] === "2"}
                          />
                        </Label>
                        
                        <RadioGroupItem value="3" id={`${item.id}-3`} className="peer sr-only" />
                        <Label htmlFor={`${item.id}-3`} className="cursor-pointer">
                          <RatingOption
                            value="3"
                            label="Good"
                            icon={Smile}
                            isSelected={formData.facilityRatings[item.id] === "3"}
                          />
                        </Label>
                        
                        <RadioGroupItem value="4" id={`${item.id}-4`} className="peer sr-only" />
                        <Label htmlFor={`${item.id}-4`} className="cursor-pointer">
                          <RatingOption
                            value="4"
                            label="Very Good"
                            icon={ThumbsUp}
                            isSelected={formData.facilityRatings[item.id] === "4"}
                          />
                        </Label>
                        
                        <RadioGroupItem value="5" id={`${item.id}-5`} className="peer sr-only" />
                        <Label htmlFor={`${item.id}-5`} className="cursor-pointer">
                          <RatingOption
                            value="5"
                            label="Excellent"
                            icon={Star}
                            isSelected={formData.facilityRatings[item.id] === "5"}
                          />
                        </Label>
                      </RadioGroup>
                    </motion.div>
                  ))}
                </div>
                
                <div className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="facilityLikes" className="text-base text-[#800000]">What do you like about this facility?</Label>
                    <Textarea
                      id="facilityLikes"
                      value={formData.facilityLikes}
                      onChange={(e) => handleInputChange("facilityLikes", e.target.value)}
                      rows={3}
                      placeholder="Please share what works well"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="facilityImprovements" className="text-base text-[#800000]">What improvements would you suggest?</Label>
                    <Textarea
                      id="facilityImprovements"
                      value={formData.facilityImprovements}
                      onChange={(e) => handleInputChange("facilityImprovements", e.target.value)}
                      rows={3}
                      placeholder="Please suggest specific improvements"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="facilityComments" className="text-base text-[#800000]">Additional Comments</Label>
                    <Textarea
                      id="facilityComments"
                      value={formData.facilityComments}
                      onChange={(e) => handleInputChange("facilityComments", e.target.value)}
                      rows={3}
                      placeholder="Any other feedback about campus facilities"
                      className="min-h-[100px] resize-none border-2 border-[#800000]/20 hover:border-[#800000] transition-colors duration-300"
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-gray-50 p-6 rounded-b-lg border-t border-gray-100">
                <Button 
                  className="w-full h-12 text-lg bg-[#800000] hover:bg-[#800000]/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Feedback"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentFeedbackForm; 