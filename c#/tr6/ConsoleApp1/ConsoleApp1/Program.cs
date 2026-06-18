namespace ConsoleApp1
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Isucka sucka = new sucka();
            sucka.hung();

            sucka=new lithg(new sucka());
            sucka.hung();

            sucka=new ooshpizin(new lithg(new sucka()));
            sucka.hung();

        }
    }
}
