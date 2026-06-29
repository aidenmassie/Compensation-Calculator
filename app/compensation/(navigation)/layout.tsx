import Nav from '@/app/ui/navigation/nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="w-full flex">
          <Nav name='John'/>
      </div>
      {children}
    </div>
  );
}
