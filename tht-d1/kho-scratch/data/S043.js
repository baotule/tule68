makeLesson("S043", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Ngắn",
        99
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "go",
        0,
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Sân đã sẵn"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "go",
        170,
        20
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "either",
                [
                  "pressed"
                ],
                [
                  [
                    "go",
                    [
                      "mx"
                    ],
                    [
                      "my"
                    ]
                  ],
                  [
                    "set",
                    "Giữ",
                    1
                  ]
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Giữ"
                      ],
                      1
                    ],
                    [
                      [
                        "set",
                        "Đích",
                        [
                          "pos"
                        ]
                      ],
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "send",
                        "Thả"
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Thả"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "<",
            [
              "var",
              "Đích"
            ],
            20
          ],
          [
            ">",
            [
              "var",
              "Đích"
            ],
            150
          ]
        ],
        [
          [
            "say",
            "Đặt lại"
          ]
        ],
        [
          [
            "send",
            "Tìm"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tìm"
      ],
      [
        "set",
        "Loại",
        0
      ],
      [
        "repeat",
        2,
        [
          [
            "add",
            "Loại",
            1
          ],
          [
            "go",
            0,
            0
          ],
          [
            "set",
            "Vế",
            [
              "-",
              40,
              [
                "×",
                [
                  "var",
                  "Loại"
                ],
                10
              ]
            ]
          ],
          [
            "set",
            "Lần",
            [
              "+",
              [
                "×",
                [
                  "var",
                  "Loại"
                ],
                2
              ],
              2
            ]
          ],
          [
            "send",
            "Thử"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Chọn"
          ],
          0
        ],
        [
          [
            "go",
            0,
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "set",
            "Bước",
            0
          ],
          [
            "set",
            "Vế",
            [
              "-",
              40,
              [
                "×",
                [
                  "var",
                  "Chọn"
                ],
                10
              ]
            ]
          ],
          [
            "repeat",
            [
              "var",
              "Ngắn"
            ],
            [
              [
                "dx",
                [
                  "var",
                  "Vế"
                ]
              ],
              [
                "add",
                "Bước",
                1
              ],
              [
                "push",
                [
                  "pos"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Ngắn ",
              [
                "var",
                "Ngắn"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Chưa có đường"
          ]
        ]
      ],
      [
        "send",
        "Xong"
      ]
    ],
    [
      0,
      [
        "receive",
        "Thử"
      ],
      [
        "set",
        "Bước",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Lần"
        ],
        [
          [
            "if",
            [
              "<",
              [
                "pos"
              ],
              [
                "var",
                "Đích"
              ]
            ],
            [
              [
                "dx",
                [
                  "var",
                  "Vế"
                ]
              ],
              [
                "add",
                "Bước",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "pos"
          ],
          [
            "var",
            "Đích"
          ]
        ],
        [
          [
            "if",
            [
              "<",
              [
                "var",
                "Bước"
              ],
              [
                "var",
                "Ngắn"
              ]
            ],
            [
              [
                "set",
                "Ngắn",
                [
                  "var",
                  "Bước"
                ]
              ],
              [
                "set",
                "Chọn",
                [
                  "var",
                  "Loại"
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xong"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "receive",
        "Xong"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "receive",
        "Xong"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Ngắn"
        ]
      ]
    ]
  ],
  "vars": [
    "Ngắn",
    "Giờ",
    "Khóa",
    "Bước",
    "Chọn",
    "Vế",
    "Giữ",
    "Đích",
    "Lần",
    "Loại"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "Bước",
    "Chọn",
    "Vế",
    "Giữ",
    "Lần",
    "Loại"
  ],
  "bugs": [
    {
      "path": [
        3,
        3,
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "-",
        20,
        [
          "×",
          [
            "var",
            "Loại"
          ],
          10
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 90,
    "y": 0,
    "startX": 0,
    "Ngắn": 3,
    "Giờ": 3,
    "Đích": 90,
    "Khóa": 1,
    "say": "Ngắn 3",
    "list": "30,60,90"
  },
  "hint": "Gãy bước lớn:Đổi mốc 40 thành 20.",
  "positions": [
    [
      0,
      0
    ],
    [
      -160,
      -40
    ],
    [
      -160,
      90
    ],
    [
      95,
      105
    ],
    [
      170,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    25,
    80
  ],
  "layers": [
    5,
    3,
    2,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 4,
    "taps": 1,
    "guide": "Kéo cờ tới đích rồi thả. Thỏ thử bước 30 và bước 20, không lặp ô, giữ đường ít bước và phát lại. Thả quá gần hoặc quá xa thì đặt lại.",
    "call": "Phát lại đường ngắn nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            170,
            20
          ],
          [
            120,
            20
          ],
          [
            90,
            20
          ]
        ],
        "expect": {
          "x": 90,
          "y": 0,
          "startX": 0,
          "Ngắn": 3,
          "Giờ": 3,
          "Đích": 90,
          "Khóa": 1,
          "say": "Ngắn 3",
          "list": "30,60,90"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            170,
            20
          ],
          [
            100,
            20
          ],
          [
            40,
            20
          ]
        ],
        "expect": {
          "x": 40,
          "y": 0,
          "startX": 0,
          "Ngắn": 2,
          "Giờ": 2,
          "Đích": 40,
          "Khóa": 1,
          "say": "Ngắn 2",
          "list": "20,40"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            170,
            20
          ],
          [
            80,
            20
          ],
          [
            10,
            20
          ]
        ],
        "expect": {
          "x": 0,
          "y": 0,
          "startX": 0,
          "Ngắn": 99,
          "Giờ": 0,
          "Đích": 10,
          "Khóa": 1,
          "Chọn": 0,
          "say": "Đặt lại",
          "list": ""
        }
      }
    ]
  },
  "printBreak": {
    "3": 3
  }
});
