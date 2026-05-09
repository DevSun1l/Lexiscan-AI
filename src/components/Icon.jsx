import * as LucideIcons from 'lucide-react';

const Icon = ({ name, className }) => {
    const IconComponent = LucideIcons[name] || LucideIcons.HelpCircle;
    return <IconComponent className={className} />;
};

export default Icon;
