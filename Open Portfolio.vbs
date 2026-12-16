Option Explicit
Dim shell, fso, root, pythonExe, command
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
root = "E:\Kriti-Portfolio"
pythonExe = "C:\Users\DELL\AppData\Local\Programs\Python\Python311\python.exe"
If Not fso.FileExists(pythonExe) Then
  MsgBox "Python was not found at " & pythonExe, vbExclamation, "Portfolio preview"
  WScript.Quit 1
End If
command = Chr(34) & pythonExe & Chr(34) & " -m http.server 8000 --bind 127.0.0.1 --directory " & Chr(34) & root & Chr(34)
shell.Run command, 0, False
WScript.Sleep 1500
shell.Run "http://localhost:8000/", 1, False