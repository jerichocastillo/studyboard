import Link from "next/link";
import { Group } from "@/lib/data";

type GroupCardProps = {
    group: Group;
};

export default function GroupCard({ group }: GroupCardProps) {
    return (
        <Link href={`/groups/${group.id}`}>
            <div className="rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition cursor-pointer">
                <h2 className="text-lg font-semibold">{group.name}</h2>
                <p className="text-sm text-gray-600">{group.subject}</p>
                <p className="mt-2 text-xs text-gray-500">
                    {group.memberCount} members
                </p>
            </div>
        </Link>
    );
}