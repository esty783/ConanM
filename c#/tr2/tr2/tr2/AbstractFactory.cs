using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading.Tasks;

namespace tr2
{
    internal abstract class AbstractFactory
    {
        public abstract TrafficTolbox GetTrafficTolbox();
        public abstract Nivot GetNivot();
        public abstract Background GetBackground();


    }
    class CarFactory : AbstractFactory
    {
        public override TrafficTolbox GetTrafficTolbox()
        {
            return new car();
        }
        public override Nivot GetNivot()
        {
            return new waze();
        }
        public override Background GetBackground()
        {
            return new roud();    
        }
}
} 




