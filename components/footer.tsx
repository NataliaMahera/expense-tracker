export default function Footer() {
  return (
    <footer className='py-4'>
      <div className='container flex flex-col items-center justify-between gap-x-3 gap-y-1 text-center text-sm text-muted-foreground sm:flex-row'>
        <p>
          Expense Tracker &copy;{new Date().getFullYear()}
        </p>
        <p className='text-xs'>
          Developed by <a href='https://github.com/NataliaMahera' className='text-primary transition-colors hover:text-accent-foreground'>Nataliia Mahera</a>
        </p>
      </div>
    </footer>
  )
}
