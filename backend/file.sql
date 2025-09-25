declare 
a int;
b int;
begin 
a:=&a;
b:=&b;
if(a>b)then
dbms_outout.put_line('a is grater');
else
dbms_output.putline('b is greater');
end if;
end;
/