makeLesson("S095", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giây",
        1
      ],
      [
        "set",
        "Soạn",
        0
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "set",
        "Cảnh",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "wipe",
        "VaiL"
      ],
      [
        "wipe",
        "TG"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -125,
        -65
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        125,
        -65
      ],
      [
        "wear",
        "Một"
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
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Soạn"
          ],
          3
        ],
        [
          [
            "set",
            "Vai",
            "A"
          ],
          [
            "send",
            "Xếp"
          ]
        ]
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
          "<",
          [
            "var",
            "Soạn"
          ],
          3
        ],
        [
          [
            "set",
            "Vai",
            "B"
          ],
          [
            "send",
            "Xếp"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Soạn"
          ],
          3
        ],
        [
          [
            "set",
            "Giây",
            [
              "+",
              [
                "mod",
                [
                  "var",
                  "Giây"
                ],
                3
              ],
              1
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Soạn"
          ],
          3
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Đang"
              ],
              0
            ],
            [
              [
                "send",
                "Xếp"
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
        "Xếp"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Soạn"
          ],
          3
        ],
        [
          [
            "push",
            [
              "var",
              "Vai"
            ],
            "VaiL"
          ],
          [
            "push",
            [
              "var",
              "Giây"
            ],
            "TG"
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Vai"
                ],
                " / "
              ],
              [
                "var",
                "Giây"
              ]
            ],
            "Dãy"
          ],
          [
            "add",
            "Soạn",
            1
          ]
        ],
        [
          [
            "set",
            "Đang",
            1
          ],
          [
            "wear",
            "Hai"
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "set",
            "Tổng",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "repeat",
            3,
            [
              [
                "add",
                "i",
                1
              ],
              [
                "set",
                "Cảnh",
                [
                  "var",
                  "i"
                ]
              ],
              [
                "set",
                "Vai",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "VaiL"
                ]
              ],
              [
                "set",
                "Chờ",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "TG"
                ]
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Vai"
                  ],
                  "A"
                ],
                [
                  [
                    "send",
                    "A"
                  ]
                ],
                [
                  [
                    "send",
                    "B"
                  ]
                ]
              ],
              [
                "add",
                "Tổng",
                [
                  "var",
                  "Chờ"
                ]
              ],
              [
                "push",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "Vai"
                    ],
                    " xong "
                  ],
                  [
                    "var",
                    "Tổng"
                  ]
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "set",
            "Đang",
            0
          ],
          [
            "wear",
            "Một"
          ],
          [
            "say",
            [
              "join",
              "Hết vở: ",
              [
                "var",
                "Tổng"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "A"
      ],
      [
        "go",
        0,
        -20
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "wait",
        [
          "var",
          "Chờ"
        ]
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        -125,
        -65
      ]
    ],
    [
      1,
      [
        "receive",
        "B"
      ],
      [
        "go",
        0,
        -20
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "wait",
        [
          "var",
          "Chờ"
        ]
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        125,
        -65
      ]
    ]
  ],
  "vars": [
    "Giây",
    "Soạn",
    "Đang",
    "Cảnh",
    "Tổng",
    "Vai",
    "i",
    "Chờ"
  ],
  "lists": {
    "VaiL": [],
    "TG": [],
    "Dãy": []
  },
  "hiddenVars": [
    "Vai",
    "i",
    "Chờ"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        3,
        5,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chờ",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Soạn": 3,
    "Cảnh": 3,
    "Tổng": 5,
    "Đang": 0,
    "list": "A xong 1,B xong 3,A xong 5",
    "x": -125,
    "other": 125,
    "say": "Hết vở: 5"
  },
  "hint": "Đổi thứ tự:Thử B-A-B với thời lượng 2-1-3.",
  "positions": [
    [
      -125,
      -65
    ],
    [
      125,
      -65
    ],
    [
      -58,
      95
    ],
    [
      55,
      95
    ],
    [
      180,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    24,
    23,
    36
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ hoặc Rô-bốt để xếp 3 cảnh (vai A/B). Trước mỗi cảnh bấm Thẻ số đổi thời lượng 1,2,3 giây. Khi đủ 3 mục, bấm Đồng hồ để diễn theo thứ tự đã chọn. Mỗi vai vào giữa sân đúng lúc, vai kia chờ; Tổng cộng thời lượng. Cờ xanh lập lịch mới.",
    "call": "Chiếu vở diễn theo lịch vừa soạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "delay": 5.8
          }
        ],
        "expect": {
          "Soạn": 3,
          "Cảnh": 3,
          "Tổng": 5,
          "Đang": 0,
          "list": "A xong 1,B xong 3,A xong 5",
          "x": -125,
          "other": 125,
          "say": "Hết vở: 5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "delay": 3.8
          }
        ],
        "expect": {
          "Soạn": 3,
          "Tổng": 3,
          "Cảnh": 3,
          "list": "B xong 1,B xong 2,A xong 3",
          "Đang": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 7.8
          }
        ],
        "expect": {
          "Soạn": 3,
          "Tổng": 7,
          "Cảnh": 3,
          "list": "B xong 3,A xong 6,B xong 7",
          "Đang": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Soạn": 1,
          "Giây": 2,
          "Đang": 0,
          "Cảnh": 0,
          "list": "A / 1"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      330,
      5,
      146,
      150
    ]
  },
  "printCompact": true
});
