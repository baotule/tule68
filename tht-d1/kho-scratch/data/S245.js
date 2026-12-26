makeLesson("S245", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Hạn",
        3
      ],
      [
        "set",
        "Trang",
        11
      ],
      [
        "set",
        "Ngày rảnh",
        0
      ],
      [
        "set",
        "Mỗi",
        0
      ],
      [
        "set",
        "Dư",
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
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Hạn",
        [
          "+",
          3,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Hạn"
                ],
                2
              ],
              3
            ],
            6
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Trang",
        [
          "+",
          11,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Trang"
                ],
                3
              ],
              11
            ],
            9
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Ngày rảnh",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "Ngày",
            1
          ],
          [
            "if",
            [
              "<",
              [
                "item",
                [
                  "var",
                  "Ngày"
                ],
                "Rảnh"
              ],
              [
                "+",
                [
                  "var",
                  "Hạn"
                ],
                1
              ]
            ],
            [
              [
                "add",
                "Ngày rảnh",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Dư",
        [
          "mod",
          [
            "var",
            "Trang"
          ],
          [
            "var",
            "Ngày rảnh"
          ]
        ]
      ],
      [
        "set",
        "Mỗi",
        [
          "/",
          [
            "-",
            [
              "var",
              "Trang"
            ],
            [
              "var",
              "Dư"
            ]
          ],
          [
            "var",
            "Ngày rảnh"
          ]
        ]
      ],
      [
        "set",
        "Ngày",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Ngày rảnh"
        ],
        [
          [
            "add",
            "Ngày",
            1
          ],
          [
            "set",
            "N",
            [
              "var",
              "Mỗi"
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Ngày"
              ],
              1
            ],
            [
              [
                "add",
                "N",
                [
                  "var",
                  "Dư"
                ]
              ]
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "item",
                  [
                    "var",
                    "Ngày"
                  ],
                  "Rảnh"
                ],
                ": "
              ],
              [
                "var",
                "N"
              ]
            ],
            "Dãy"
          ],
          [
            "add",
            "Tổng",
            [
              "var",
              "N"
            ]
          ]
        ]
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tổng"
          ],
          [
            "var",
            "Trang"
          ]
        ],
        [
          [
            "say",
            [
              "join",
              "Đủ ",
              [
                "var",
                "Tổng"
              ]
            ]
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "say",
            "Thiếu trang"
          ],
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Hạn ",
          [
            "var",
            "Hạn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Hạn",
    "Trang",
    "Ngày rảnh",
    "Mỗi",
    "Dư",
    "Ngày",
    "N",
    "Tổng"
  ],
  "lists": {
    "Rảnh": [
      1,
      3,
      4,
      6,
      7
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Ngày",
    "N",
    "Tổng"
  ],
  "bugs": [
    {
      "path": [
        3,
        10,
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "N",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Hạn": 3,
    "Trang": 11,
    "Ngày rảnh": 2,
    "Mỗi": 5,
    "Dư": 1,
    "Tổng": 11,
    "list": "1: 6,3: 5"
  },
  "hint": "Tuần mới:Thay ngày rảnh trong danh sách.",
  "positions": [
    [
      135,
      -110
    ],
    [
      -15,
      80
    ],
    [
      0,
      -105
    ],
    [
      165,
      10
    ],
    [
      120,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    27,
    27,
    26,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ chọn hạn 3,5,7 ngày; bấm Sách chọn 11,14,17 trang. Lịch rảnh ngày 1,3,4,6,7. Bấm Cú: lập lịch đọc đều trên những ngày rảnh không sau hạn, trang dư dồn ngày rảnh đầu. Bạn nhỏ và Rô-bốt báo tổng và hạn.",
    "call": "Lịch đọc đủ trang trước hạn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Hạn": 3,
          "Trang": 11,
          "Ngày rảnh": 2,
          "Mỗi": 5,
          "Dư": 1,
          "Tổng": 11,
          "list": "1: 6,3: 5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Hạn": 5,
          "Trang": 14,
          "Ngày rảnh": 3,
          "Mỗi": 4,
          "Dư": 2,
          "Tổng": 14,
          "list": "1: 6,3: 4,4: 4"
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
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Hạn": 7,
          "Trang": 17,
          "Ngày rảnh": 5,
          "Mỗi": 3,
          "Dư": 2,
          "Tổng": 17,
          "list": "1: 5,3: 3,4: 3,6: 3,7: 3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      5,
      175,
      145,
      177
    ]
  },
  "printCompact": true
});
