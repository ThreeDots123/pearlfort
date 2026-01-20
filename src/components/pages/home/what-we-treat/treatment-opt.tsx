import { Card, CardContent } from "@/components/ui/card";

export default function TreatmentOpt({opt}: {opt: string}) {
    return <Card className="py-2 rounded-md shadow-xl border-none w-fit h-fit items-center">
            <CardContent className="flex items-center gap-4">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="30" height="30" rx="15" fill="#FFE0B0"/>
            <path d="M13 7C12.4696 7 11.9609 7.21071 11.5858 7.58579C11.2107 7.96086 11 8.46957 11 9V11H9C8.46957 11 7.96086 11.2107 7.58579 11.5858C7.21071 11.9609 7 12.4696 7 13V17C7 17.5304 7.21071 18.0391 7.58579 18.4142C7.96086 18.7893 8.46957 19 9 19H11V21C11 21.5304 11.2107 22.0391 11.5858 22.4142C11.9609 22.7893 12.4696 23 13 23H17C17.5304 23 18.0391 22.7893 18.4142 22.4142C18.7893 22.0391 19 21.5304 19 21V19H21C21.5304 19 22.0391 18.7893 22.4142 18.4142C22.7893 18.0391 23 17.5304 23 17V13C23 12.4696 22.7893 11.9609 22.4142 11.5858C22.0391 11.2107 21.5304 11 21 11H19V9C19 8.46957 18.7893 7.96086 18.4142 7.58579C18.0391 7.21071 17.5304 7 17 7H13Z" fill="#FF9E0B"/>
        </svg>

            <p className="text-sm font-medium">{opt}</p>
        </CardContent>
    </Card>
}