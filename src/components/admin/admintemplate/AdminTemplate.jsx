import TemplateCard from "../../../cards/user/TemplateCard";
import AdminTemplateHeader from "./AdminTemplateHeader";


export default function AdminTemplate() {
  return (
    <>
    <AdminTemplateHeader/>


    <div className="min-h-screen bg-gray-100 p-8">
      
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, ].map((item) => (
          <TemplateCard key={item} />
        ))}
      </div>
    </div>
    
    
    </>
    
  );
}