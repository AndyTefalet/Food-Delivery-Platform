# Define the Storage component as an INTERFACE library.
add_library(StorageLib INTERFACE)
# Export the current directory so other modules can use #include "FileStorage.h"
target_include_directories(StorageLib INTERFACE .)
