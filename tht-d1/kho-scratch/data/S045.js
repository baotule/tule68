makeLesson("S045", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "X",
        -90
      ],
      [
        "set",
        "Y",
        -100
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn hoa"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -90,
        -100
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        -125,
        85
      ],
      [
        "wear",
        "Một"
      ],
      [
        "show"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        85
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        125,
        85
      ],
      [
        "wear",
        "Ba"
      ],
      [
        "say",
        "3 cánh"
      ]
    ],
    [
      4,
      [
        "start"
      ],
      [
        "say",
        [
          "join",
          [
            "+",
            2,
            [
              "round",
              [
                "/",
                [
                  "pos"
                ],
                125
              ]
            ]
          ],
          " cánh"
        ]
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
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Cánh",
            [
              "+",
              2,
              [
                "round",
                [
                  "/",
                  [
                    "pos"
                  ],
                  125
                ]
              ]
            ]
          ],
          [
            "set",
            "Hướng",
            [
              "×",
              90,
              [
                "mod",
                [
                  "+",
                  [
                    "var",
                    "Cánh"
                  ],
                  1
                ],
                2
              ]
            ]
          ],
          [
            "send",
            "Giải mã"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Giải mã"
      ],
      [
        "set",
        "Bận",
        1
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Hướng"
          ],
          90
        ],
        [
          [
            "set",
            "i",
            [
              "+",
              [
                "var",
                "X"
              ],
              [
                "×",
                30,
                [
                  "var",
                  "Cánh"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "i",
            [
              "+",
              [
                "var",
                "Y"
              ],
              [
                "×",
                30,
                [
                  "var",
                  "Cánh"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "i"
          ],
          90
        ],
        [
          [
            "set",
            "Báo",
            "Vượt vùng"
          ],
          [
            "say",
            "Vượt vùng"
          ]
        ],
        [
          [
            "down"
          ],
          [
            "dir",
            [
              "var",
              "Hướng"
            ]
          ],
          [
            "move",
            [
              "×",
              30,
              [
                "var",
                "Cánh"
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "set",
            "X",
            [
              "pos"
            ]
          ],
          [
            "set",
            "Y",
            [
              "height"
            ]
          ],
          [
            "add",
            "Lượt",
            1
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Cánh"
                ],
                " / "
              ],
              [
                "var",
                "Hướng"
              ]
            ],
            "Dãy"
          ],
          [
            "set",
            "Báo",
            "Đã ghi"
          ],
          [
            "say",
            ""
          ],
          [
            "send",
            "Đã ghi"
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            "Kho: ",
            [
              "var",
              "X"
            ]
          ],
          [
            "join",
            " / ",
            [
              "var",
              "Y"
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Giải mã"
      ],
      [
        "say",
        [
          "join",
          "Cánh ",
          [
            "var",
            "Cánh"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đã ghi"
      ],
      [
        "say",
        [
          "join",
          "Lượt ",
          [
            "var",
            "Lượt"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cánh",
    "Hướng",
    "X",
    "Y",
    "Lượt",
    "Báo",
    "i",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Cánh",
    "Hướng",
    "Lượt",
    "Báo",
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        4,
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "move",
        [
          "var",
          "Cánh"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 3,
    "X": -30,
    "Y": 20,
    "x": -30,
    "y": 20,
    "list": "1 / 0,2 / 90,3 / 0",
    "lines": 3,
    "say": "Kho: -30 / 20"
  },
  "hint": "Mã dài hơn:Thử một lệnh 4 cánh nhưng vẫn kiểm biên.",
  "positions": [
    [
      -90,
      -100
    ],
    [
      30,
      -135
    ],
    [
      -170,
      -10
    ],
    [
      -185,
      -135
    ],
    [
      -125,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    28,
    32,
    24,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba hoa ở hàng trên có 1, 2, 3 cánh theo thứ tự trái sang phải. Hoa màu nhạt đi lên, hoa đỏ đi phải. Mỗi cánh là 30 bước. Bấm hoa để Ong đọc mã rồi đi thật, lưu mã và vị trí. Ong phải giữ trong vùng x=-90..90, y=-100..80; lệnh vượt biên không ghi. Bấm Bướm khi muốn đọc kết quả, cờ xanh xóa đường.",
    "call": "Đọc được vị trí kho mật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -125,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              0,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              125,
              85
            ],
            "name": "Hoa"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 3,
          "X": -30,
          "Y": 20,
          "x": -30,
          "y": 20,
          "list": "1 / 0,2 / 90,3 / 0",
          "lines": 3,
          "say": "Kho: -30 / 20"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              0,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              0,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              0,
              85
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Lượt": 3,
          "X": 90,
          "Y": -100,
          "Báo": "Vượt vùng",
          "lines": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              125,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              125,
              85
            ],
            "name": "Hoa"
          },
          {
            "point": [
              125,
              85
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Lượt": 2,
          "X": -90,
          "Y": 80,
          "Báo": "Vượt vùng",
          "lines": 2
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      340,
      120,
      135,
      125
    ]
  },
  "printCompact": true,
  "pen": true
});
