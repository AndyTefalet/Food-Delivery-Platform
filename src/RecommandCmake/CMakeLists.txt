
add_library(RecommenderLib STATIC 
    RecommendLogicAlgo.cpp
)


target_include_directories(RecommenderLib PUBLIC .)


target_link_libraries(RecommenderLib PRIVATE GTest::gtest)


add_executable(recommender_unit_test recommender_test.cpp)


target_link_libraries(recommender_unit_test 
    RecommenderLib 
    GTest::gtest_main
)
