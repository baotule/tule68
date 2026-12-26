makeLesson("S099", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        0,
        -110
      ],
      [
        "set",
        "Khoảng",
        140
      ],
      [
        "set",
        "Bóng",
        60
      ],
      [
        "set",
        "Đang kéo",
        0
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Chuẩn",
        60
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "send",
        "Mẫu"
      ],
      [
        "send",
        "Chiếu"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Mở"
          ],
          0
        ],
        [
          [
            "set",
            "Đang kéo",
            1
          ],
          [
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "x",
                [
                  "mx"
                ]
              ],
              [
                "if",
                [
                  ">",
                  [
                    "pos"
                  ],
                  100
                ],
                [
                  [
                    "x",
                    100
                  ]
                ]
              ],
              [
                "if",
                [
                  "<",
                  [
                    "pos"
                  ],
                  -100
                ],
                [
                  [
                    "x",
                    -100
                  ]
                ]
              ],
              [
                "set",
                "Khoảng",
                [
                  "+",
                  [
                    "pos"
                  ],
                  140
                ]
              ],
              [
                "set",
                "Bóng",
                [
                  "round",
                  [
                    "/",
                    8400,
                    [
                      "var",
                      "Khoảng"
                    ]
                  ]
                ]
              ],
              [
                "set",
                "Sai",
                [
                  "math",
                  "abs",
                  [
                    "-",
                    [
                      "var",
                      "Bóng"
                    ],
                    [
                      "var",
                      "Chuẩn"
                    ]
                  ]
                ]
              ],
              [
                "send",
                "Chiếu"
              ]
            ]
          ],
          [
            "set",
            "Đang kéo",
            0
          ]
        ]
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Mở"
          ],
          0
        ],
        [
          [
            "nextCostume"
          ],
          [
            "set",
            "Chuẩn",
            [
              "item",
              [
                "costume",
                "number"
              ],
              "Cỡ mẫu"
            ]
          ],
          [
            "set",
            "Sai",
            [
              "math",
              "abs",
              [
                "-",
                [
                  "var",
                  "Bóng"
                ],
                [
                  "var",
                  "Chuẩn"
                ]
              ]
            ]
          ],
          [
            "send",
            "Mẫu"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Chiếu"
      ],
      [
        "size",
        [
          "var",
          "Bóng"
        ]
      ],
      [
        "effect",
        "ghost",
        20
      ]
    ],
    [
      2,
      [
        "receive",
        "Mẫu"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Mẫu cỡ"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mở màn"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đang kéo"
          ],
          0
        ],
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "Sai"
              ],
              2
            ],
            [
              [
                "set",
                "Mở",
                1
              ],
              [
                "send",
                "Mở màn"
              ],
              [
                "say",
                "Trùng mẫu!"
              ]
            ],
            [
              [
                "say",
                [
                  "join",
                  "Còn lệch ",
                  [
                    "var",
                    "Sai"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Mở màn"
      ],
      [
        "effect",
        "ghost",
        0
      ]
    ],
    [
      5,
      [
        "receive",
        "Mẫu cỡ"
      ],
      [
        "size",
        [
          "var",
          "Chuẩn"
        ]
      ],
      [
        "effect",
        "ghost",
        10
      ]
    ]
  ],
  "vars": [
    "Khoảng",
    "Bóng",
    "Chuẩn",
    "Sai",
    "Mở",
    "Đang kéo"
  ],
  "lists": {
    "Cỡ mẫu": [
      60,
      70,
      105
    ]
  },
  "hiddenVars": [
    "Đang kéo"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bóng",
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chuẩn": 70,
    "Khoảng": 120,
    "Bóng": 70,
    "Sai": 0,
    "Mở": 1,
    "fourthSize": 70,
    "sixthSize": 70,
    "thirdWear": 2
  },
  "hint": "Mẫu mới:Thêm cỡ 84, tìm tọa độ đèn tương ứng.",
  "positions": [
    [
      -170,
      -125
    ],
    [
      0,
      -110
    ],
    [
      0,
      35
    ],
    [
      0,
      35
    ],
    [
      150,
      -125
    ],
    [
      0,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    24,
    100,
    60,
    100,
    60
  ],
  "layers": [
    4,
    5,
    1,
    3,
    4,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Đèn ngang từ x=−100 đến 100. Khoảng cách tới mốc bên trái x=−140 là x đèn +140; bóng trên rèm có cỡ 8400/khoảng cách, làm tròn. Bấm thẻ chọn bóng mẫu 60, 70, 105; kéo đèn cho cỡ bóng trùng mẫu (sai ≤1), rồi bấm Bạn nhỏ mở màn. Cờ xanh đặt lại.",
    "call": "Ghép bóng trùng đường mẫu để mở màn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                -10,
                -110
              ],
              [
                -20,
                -110
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chuẩn": 70,
          "Khoảng": 120,
          "Bóng": 70,
          "Sai": 0,
          "Mở": 1,
          "fourthSize": 70,
          "sixthSize": 70,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chuẩn": 70,
          "Khoảng": 140,
          "Bóng": 60,
          "Sai": 10,
          "Mở": 0,
          "thirdWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                -30,
                -110
              ],
              [
                -60,
                -110
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chuẩn": 105,
          "Khoảng": 80,
          "Bóng": 105,
          "Sai": 0,
          "Mở": 1,
          "fourthSize": 105,
          "sixthSize": 105
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -110
              ],
              [
                50,
                -110
              ],
              [
                100,
                -110
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chuẩn": 60,
          "Khoảng": 240,
          "Bóng": 35,
          "Sai": 25,
          "Mở": 0,
          "fourthSize": 35
        }
      }
    ]
  },
  "printCompact": true
});
