// See https://aka.ms/new-console-template for more information
using ConsoleApp1;

Console.WriteLine("Hello, World!");


//internal partial class Program
//{
//   static void Main(string[] args) { 


    contact c = new contact("c", 10, 5);
    contact c1 = new contact("c1", 2, 2);
    contact c2 = new contact("c2", 3, 3);
    contact c3 = new contact("c3", 4, 4);
    c.addShife(c1);
    c.addShife(c2);
    c.move(3, 3);
    Notcontact e = new Notcontact("e", 3, 3);
    Notcontact e1 = new Notcontact("e1", 4, 4);
    c1.addShife(e);
        //}
//}