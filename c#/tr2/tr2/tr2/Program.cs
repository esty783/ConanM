using tr2;

AbstractFactory factory1;

factory1 = new CarFactory();

Console.WriteLine(factory1.GetTrafficTolbox().GetType().Name);
Console.WriteLine(factory1.GetBackground().GetType().Name);
Console.WriteLine(factory1.GetNivot().GetType().Name);
