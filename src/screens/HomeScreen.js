import React, { useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { BellIcon, MagnifyingGlassIcon } from "react-native-heroicons/outline";
import { useNavigation } from "@react-navigation/native";
import TrendingMovies from "../components/TrendingMovie";
import { useQuery } from "@tanstack/react-query";
import {
  fetchGenres,
  fetchPopularMovie,
  fetchTopRatedMovie,
  fetchTrendingMovie,
  fetchUpComingMovie,
} from "../../utils/moviesapi";
import Loading from "../components/Loading";
import TopRatedMovies from "../components/TopRatedMovies";
import PopularMovie from "../components/PopularMovie";
import UpcomingMovie from "../components/UpcomingMovie";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [popular, setPopular] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [genre, setGenres] = useState([]);

  const { isLoading: isTrendingLoading } = useQuery({
    queryKey: ["trendingMovies"],
    queryFn: fetchTrendingMovie,
    onSuccess: (data) => {
      setTrending(data.results);
    },
    onError: (error) => {
      console.log("Error fetching trending Movies", error);
    },
  });

  const { isLoading: isTopRatedLoading } = useQuery({
    queryKey: ["topratedMovies"],
    queryFn: fetchTopRatedMovie,
    onSuccess: (data) => {
      setTopRated(data.results);
    },
    onError: (error) => {
      console.log("Error fetching Top Rated Movies", error);
    },
  });

  const { isLoading: isPopularLoading } = useQuery({
    queryKey: ["popularMovies"],
    queryFn: fetchPopularMovie,
    onSuccess: (data) => {
      setPopular(data.results);
    },
    onError: (error) => {
      console.log("Error fetching Popular Movies", error);
    },
  });

  const { isLoading: isUpcomingLoading } = useQuery({
    queryKey: ["upcomingMovies"],
    queryFn: fetchUpComingMovie,
    onSuccess: (data) => {
      setUpcoming(data.results);
    },
    onError: (error) => {
      console.log("Error fetching Popular Movies", error);
    },
  });

  const { isLoading: isGenresLoading } = useQuery({
    queryKey: ["genres"],
    queryFn: fetchGenres,
    onSuccess: (data) => {
      setGenres(data.genres);
    },
    onError: (error) => {
      console.log("Error fetching Genre", error);
    },
  });

  return (
    <View style={{ flex: 1 }}>
      <Image
        source={require("../../assets/images/homescreen1.png")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
        }}
        resizeMode="cover"
      />
      <ScrollView contentContainerStyle={{ marginTop: 16 }}>
        <StatusBar style="light" />

        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 16,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              borderWidth: 2,
              borderColor: "white",
              borderRadius: 25,
              overflow: "hidden",
            }}
          >
            <Image
              source={require("../../assets/images/avatar.png")}
              style={{ width: 45, height: 45 }}
              resizeMode="cover"
            />
          </View>

          {/* Icons */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <BellIcon size={30} strokeWidth={2} color="white" />
            <TouchableOpacity
              onPress={() => navigation.navigate("Tìm Kiếm")}
              style={{ marginLeft: 16 }}
            >
              <MagnifyingGlassIcon size={30} strokeWidth={2} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={{ paddingHorizontal: 15 }}>
          {isTrendingLoading ? (
            <Loading />
          ) : (
            <View>
              {/* Phim Xu Hướng*/}
              {trending?.length > 0 && (
                <TrendingMovies title="Phim Xu Hướng" data={trending} />
              )}

              {/* Phổ Biến */}
              {popular?.length > 0 && (
                <PopularMovie title="Phổ Biến" data={popular} />
              )}

              {/* Đánh Giá Cao */}
              {topRated?.length > 0 && (
                <TopRatedMovies
                  title="Đánh Giá Cao"
                  data={topRated}
                  genre={genre}
                />
              )}

              {/* Sắp Ra Mắt */}
              {upcoming?.length > 0 && (
                <UpcomingMovie title="Sắp Ra Mắt" data={upcoming} />
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
